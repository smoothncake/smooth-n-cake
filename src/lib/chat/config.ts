/**
 * Chat assistant configuration (adapted from the WhatsApp chatbot kit).
 * Business facts come from src/config and src/data, so the bot never knows more than the website.
 * RULE: never add a price, offer or claim the owner has not confirmed. The bot may ONLY use what
 * is written here.
 */
import { siteConfig } from "@/config/site";
import { whatsappConfig } from "@/config/whatsapp";
import { cakes } from "@/data/cakes";
import { formatWhatsAppNumber } from "@/lib/whatsapp";

export type Item = {
  name: string;
  note?: string;
  /** Number, or null when there is no confirmed price ("price on request"). */
  price: number | null;
  /** false hides it from the bot. Default true. */
  available?: boolean;
  popular?: boolean;
};
export type Category = {
  title: string;
  /** Shown after the title, e.g. "price per 1 kg". */
  unit?: string;
  items: Item[];
};
export type Offer = { title: string; body: string; endsAt?: string };
export type OrderField = {
  /** JSON key sent to the model and used in the order card. */
  key: string;
  /** Label on the order card. */
  label: string;
  /** Label used in the WhatsApp message (defaults to label). */
  waLabel?: string;
  /** Plain-English instruction for the bot. */
  ask: string;
};

const { address } = siteConfig.contact;

export const chat = {
  /** Short id: prefixes browser storage keys. */
  id: "smoothncake",

  business: {
    name: siteConfig.name,
    kind: "home bakery that makes fresh cream cakes and customised cakes",
    /** Not published yet. */
    city: "Tiruchirappalli (Trichy)",
    address,
    directionsUrl:
      siteConfig.contact.mapsUrl ||
      (address
        ? `https://maps.google.com/?q=${encodeURIComponent(address)}`
        : ""),
    /** Not published yet. */
    hours: "",
    phoneDisplay: formatWhatsAppNumber() ?? "",
    whatsappDigits: whatsappConfig.number.replace(/\D/g, ""),
    instagram: siteConfig.social.instagram,
    notice: "",
  },

  currency: { symbol: "₹", locale: "en-IN" },

  catalog: [
    {
      title: "Fresh cream cakes",
      unit: "prices are confirmed by the bakery on WhatsApp",
      items: cakes.map((c) => ({
        name: c.name,
        price: null,
        popular: c.slug === "butterscotch" || c.slug === "blueberry",
      })),
    },
    {
      title: "Customised cakes",
      unit: "priced by design and size, the bakery quotes on WhatsApp",
      items: [
        { name: "Birthday cake", price: null },
        { name: "Wedding cake", price: null },
        { name: "Anniversary cake", price: null },
        { name: "Theme cake", price: null },
        { name: "Kids' party cake", price: null },
      ],
    },
  ] as Category[],

  /** Never invent one. */
  offers: [] as Offer[],

  /** Facts the owner has stated (logo, mural and brief). */
  facts: [
    {
      topic: "Speciality",
      answer:
        "Fresh cream cakes are our speciality, especially butterscotch and blueberry, plus customised cakes for any occasion.",
    },
    {
      topic: "Freshness",
      answer: "Every cake is handbaked with love and freshly baked every day.",
    },
    {
      topic: "Customisation",
      answer:
        "Cakes can be customised to the customer's liking: flavour, size, colours, design and the message on the cake. Customers can send reference photos on WhatsApp.",
    },
    {
      topic: "Menu and prices",
      answer:
        "Prices depend on weight, flavour and customisation, and are confirmed by the bakery on WhatsApp.",
    },
    {
      topic: "Address, phone, delivery and takeaway",
      answer:
        "Located at Vanjinathan Nagar, Dheeran Nagar, Karumandapam, Tiruchirappalli, Tamil Nadu 620102. Phone & WhatsApp: +91 80983 34222. Both Home Delivery and Takeaway are available.",
    },
  ],

  order: {
    intro: `Hi ${siteConfig.name}! I'd like to order a cake.`,
    outro: "(Sent from the website chat)",
    cardTitle: "Your cake request",
    fields: [
      {
        key: "name",
        label: "Your name",
        waLabel: "Name",
        ask: "the customer's OWN name, the person placing the order (never the name of the person the cake is for)",
      },
      {
        key: "for",
        label: "Cake for",
        ask: "who the cake is for or whose celebration it is (for example 'my friend Uma', 'my son')",
      },
      {
        key: "occasion",
        label: "Occasion",
        ask: "birthday, anniversary, wedding, theme party...",
      },
      { key: "date", label: "Date", ask: "the date they need it" },
      {
        key: "flavour",
        label: "Flavour",
        ask: "flavour, for example butterscotch or blueberry fresh cream cake",
      },
      {
        key: "size",
        label: "Size / guests",
        ask: "size, weight or number of guests",
      },
      { key: "design", label: "Design", ask: "design, colours or theme ideas" },
      {
        key: "message",
        label: "On the cake",
        ask: "words to write on the cake",
      },
      {
        key: "deliveryType",
        label: "Order type",
        waLabel: "Delivery / Takeaway",
        ask: "whether they want Home Delivery or Takeaway",
      },
      {
        key: "address",
        label: "Delivery address",
        waLabel: "Delivery Address",
        ask: "delivery address or location (only needed if they chose Home Delivery)",
      },
    ] as OrderField[],
    /** ALL of these must be known before the order card appears. */
    required: ["name", "date"],
    /** At least ONE of these must be known too. */
    requireAny: ["flavour", "design"],
    /** Words that make the server double-check for order details. */
    triggers: [
      "order",
      "birthday",
      "anniversary",
      "wedding",
      "party",
      "celebrat",
      "custom",
      "theme",
      "kg",
      "cake for",
      "need a",
      "name is",
      "butterscotch",
      "blueberry",
    ],
    guidance: [
      "The person chatting is often ordering for someone else (a friend, child, parent). Never assume the customer is the person celebrating. Ask 'Who is the cake for?' and, separately, 'May I have your name for the order?'.",
      "Ask for two related details at a time so it stays quick. If the customer gives several details in one message, take them all and ask only for what is missing.",
    ],
  },

  languages: "English, Tamil, Tanglish (Tamil in English letters) or Hindi",

  /** Instant answers for known questions, before any AI is used (also the offline safety net). */
  quickAnswers: [
    {
      match: ["eggless", "egg less", "without egg"],
      text: "Yes! Eggless options are available — our team confirms egg or eggless preferences for your cake on WhatsApp.",
    },
    {
      match: ["deliver", "takeaway", "take away", "pickup", "pick up"],
      text: "We offer both Home Delivery and Takeaway from our Karumandapam, Tiruchirappalli kitchen. Tap 'Plan a custom cake' to start your order!",
    },
    {
      match: ["fresh"],
      text: "Every cake is handbaked with love and freshly baked every day.",
    },
  ] as { match: string[]; text: string }[],

  /** Quick-reply buttons under the welcome message. */
  chips: {
    menu: "Show me the flavours",
    order: "Plan a custom cake",
    howto: "How do I order?",
    contact: "Talk to the bakery",
  },

  texts: {
    welcome: `Hi there, welcome to ${siteConfig.name}!\n\nI can help you pick a fresh cream cake, plan a customised cake for your celebration, or send your order to the bakery on WhatsApp. What are we celebrating?`,
    headerTitle: siteConfig.name,
    headerSubtitle: "Ask about cakes and orders",
    placeholder: "Type your message…",
    footnote: "Prices and orders are confirmed by the bakery on WhatsApp.",
    launcherHint: "Hi! Need help choosing a cake?",
    thinking: ["Thinking", "Checking our cakes", "Writing a reply"],
    menuIntro: "Here are our fresh cream cakes and customised cakes:",
    menuOutro:
      "Prices depend on size and design, and the bakery confirms them on WhatsApp. Anything catch your eye?",
    howto:
      "Ordering is easy:\n\n• **Tell me the details**: occasion, date, flavour and design\n• **Send it on WhatsApp**: I'll prepare the message for you\n• **The bakery confirms**: price, size and pickup on WhatsApp\n\nShall we start? What's the occasion?",
    sendButton: "Send to the bakery on WhatsApp",
    sendNote: "The bakery confirms the price and your order on WhatsApp.",
    /** {contact} is replaced with the WhatsApp number when known. */
    unknown:
      "I want to get this right for you, so the quickest way is a WhatsApp message to the bakery{contact}. Meanwhile, I can show you our flavours or help plan your cake.",
  },

  siteUrl: siteConfig.url,
};

export type ChatConfig = typeof chat;
