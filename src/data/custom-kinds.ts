/** Kinds of custom cakes the bakery makes, shown as pastel cards. */
export interface CustomKind {
  title: string;
  blurb: string;
  /** Prefilled into the WhatsApp enquiry. */
  occasion: string;
  icon: "cake" | "gem" | "heart" | "sparkles" | "party" | "pen";
  tone: "blush" | "peach" | "lilac" | "sage" | "butter" | "sky";
}

export const customKinds: CustomKind[] = [
  {
    title: "Birthday",
    blurb: "First birthdays to big numbers.",
    occasion: "Birthday",
    icon: "cake",
    tone: "blush",
  },
  {
    title: "Wedding",
    blurb: "Tall tiers for the big day.",
    occasion: "Wedding",
    icon: "gem",
    tone: "peach",
  },
  {
    title: "Anniversary",
    blurb: "For the years you've shared.",
    occasion: "Anniversary",
    icon: "heart",
    tone: "lilac",
  },
  {
    title: "Theme cakes",
    blurb: "Any idea you can imagine, turned into cake.",
    occasion: "Theme party",
    icon: "sparkles",
    tone: "sage",
  },
  {
    title: "Kids' party",
    blurb: "Bright, playful colours they'll love.",
    occasion: "Kids' party",
    icon: "party",
    tone: "butter",
  },
  {
    title: "Name & message",
    blurb: "Your words, piped by hand.",
    occasion: "Personalised message",
    icon: "pen",
    tone: "sky",
  },
];
