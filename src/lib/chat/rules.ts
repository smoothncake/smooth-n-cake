/**
 * Instant answers for the quick-reply buttons, and the safety net when no AI provider is configured,
 * busy or down. Everything comes from config.ts. Runs in the browser, so it never needs the network.
 */
import { chat } from "./config";
import { liveItems } from "./knowledge";

export type RuleLink = { label: string; href: string };
export type RuleReply = { text: string; chips?: string[]; links?: RuleLink[] };

const pickOne = <T>(a: T[]) => a[Math.floor(Math.random() * a.length)];
const has = (s: string, ...words: (string | RegExp)[]) =>
  words.some((w) => (typeof w === "string" ? s.includes(w) : w.test(s)));

export const CHIPS = chat.chips;
/** Button labels answered instantly in the browser (no AI call). */
export const INSTANT = new Set<string>([
  CHIPS.menu,
  CHIPS.howto,
  CHIPS.contact,
]);

const whatsappLink = (): RuleLink[] =>
  chat.business.whatsappDigits
    ? [
        {
          label: "Chat on WhatsApp",
          href: `https://wa.me/${chat.business.whatsappDigits}?text=${encodeURIComponent(chat.order.intro)}`,
        },
      ]
    : [];

const contactSuffix = () =>
  chat.business.phoneDisplay ? ` on ${chat.business.phoneDisplay}` : "";

export const welcome: RuleReply = {
  text: chat.texts.welcome,
  chips: [CHIPS.menu, CHIPS.order, CHIPS.howto, CHIPS.contact],
};

export const menuText = () =>
  `${chat.texts.menuIntro}\n\n${chat.catalog
    .map((c) => {
      const items = liveItems(c.items);
      return items.length
        ? `${c.title}\n${items.map((i) => `• **${i.name}**${i.popular ? ": a signature favourite" : ""}`).join("\n")}`
        : "";
    })
    .filter(Boolean)
    .join("\n\n")}\n\n${chat.texts.menuOutro}`;

export const OFF_TOPIC_RE =
  /\b(salary|income|revenue|profit|personal|private|owner|age|married|wife|husband|family|girlfriend|boyfriend|password|passcode|otp|bank|account|aadhar|pan card|api key|secret|code|python|javascript|java|html|politics|election|president|prime minister|crypto|bitcoin|stock|weather|news|movie|song|joke|homework|essay|math|calculate)\b/i;

export function ruleReply(raw: string): RuleReply {
  const b = chat.business;
  const s = raw.toLowerCase().trim();

  if (OFF_TOPIC_RE.test(s)) {
    return {
      text: "Sorry, I can't answer that question. Feel free to ask me anything about Smooth n' Cake flavours, customisation, phone/location, or ordering a cake!",
      chips: [CHIPS.menu, CHIPS.order],
    };
  }

  if (raw === CHIPS.howto)
    return { text: chat.texts.howto, chips: [CHIPS.order, CHIPS.menu] };

  if (raw === CHIPS.contact)
    return {
      text: b.phoneDisplay
        ? `You can call or WhatsApp us on **${b.phoneDisplay}**. Our bakery is at ${b.address}.`
        : "WhatsApp ordering opens soon. Meanwhile, I can show you our flavours.",
      links: [
        ...whatsappLink(),
        ...(b.directionsUrl
          ? [{ label: "Open Google Maps", href: b.directionsUrl }]
          : []),
      ],
      chips: [CHIPS.menu, CHIPS.order],
    };

  // a specific cake by name (longest name wins)
  const item = chat.catalog
    .flatMap((c) => liveItems(c.items))
    .filter((i) => s.includes(i.name.toLowerCase()))
    .sort((a, z) => z.name.length - a.name.length)[0];
  if (item) {
    return {
      text: `${item.name} is made fresh to order, and the price depends on the size and design. Tell me the date and occasion and I'll prepare your order for the bakery, or message them on WhatsApp${contactSuffix()}.`,
      chips: [CHIPS.order, CHIPS.menu],
      links: whatsappLink(),
    };
  }

  if (
    has(
      s,
      /^(hi|hello|hey|hai|vanakkam|namaste|good (morning|evening|afternoon))\b/,
    )
  )
    return {
      text: pickOne([
        "Hello! What can I help you with today?",
        "Hey, nice to see you! How can I help?",
      ]),
      chips: welcome.chips,
    };

  if (has(s, "phone", "call", "number", "contact", "whatsapp", "instagram"))
    return ruleReply(CHIPS.contact);

  if (has(s, "address", "where", "location", "direction", "map", "reach")) {
    return b.address
      ? {
          text: `You'll find us at ${b.address}.${b.phoneDisplay ? ` Call or WhatsApp us on **${b.phoneDisplay}**.` : ""} Tap below for directions.`,
          links: [
            ...(b.directionsUrl
              ? [{ label: "Open Google Maps", href: b.directionsUrl }]
              : []),
            ...whatsappLink(),
          ],
          chips: [CHIPS.menu, CHIPS.order],
        }
      : {
          text: `Our address isn't on the website yet. Message the bakery on WhatsApp${contactSuffix()} and they'll share pickup details.`,
          links: whatsappLink(),
          chips: [CHIPS.menu, CHIPS.order],
        };
  }

  if (has(s, "open", "hour", "close", "timing", "today")) {
    return b.hours
      ? { text: `We're open ${b.hours}.`, chips: [CHIPS.menu, CHIPS.order] }
      : {
          text: `Our opening hours will be on the website soon. For now, message the bakery on WhatsApp${contactSuffix()}.`,
          links: whatsappLink(),
          chips: [CHIPS.menu, CHIPS.order],
        };
  }

  for (const q of chat.quickAnswers)
    if (has(s, ...q.match))
      return { text: q.text, chips: [CHIPS.menu, CHIPS.order] };

  if (
    has(
      s,
      "menu",
      "flavour",
      "flavor",
      "price",
      "rate",
      "cost",
      "how much",
      "list",
    )
  )
    return { text: menuText(), chips: [CHIPS.order, CHIPS.howto] };

  if (
    has(
      s,
      "order",
      "book",
      "custom",
      "plan",
      "birthday",
      "wedding",
      "anniversary",
    )
  )
    return {
      text: `Lovely! Tell me the details: ${chat.order.fields
        .slice(2, 6)
        .map((f) => f.label.toLowerCase())
        .join(
          ", ",
        )}. You can also message the bakery directly on WhatsApp${contactSuffix()}.`,
      links: whatsappLink(),
      chips: [CHIPS.menu],
    };

  if (has(s, "thank", "thanks", "nandri"))
    return {
      text: pickOne([
        "You're welcome! Come back if you need anything else.",
        "Anytime!",
      ]),
    };

  return {
    text: "Sorry, I can't answer that question. Feel free to ask me anything about Smooth n' Cake flavours, customisation, phone/location, or ordering a cake!",
    chips: [CHIPS.menu, CHIPS.order, CHIPS.howto],
  };
}
