import type { Occasion } from "@/types/content";

/** Occasion categories. Add `image` once real photos for each occasion arrive. */
export const occasions: Occasion[] = [
  {
    slug: "birthday",
    name: "Birthdays",
    description:
      "Their favourite flavour, their age, their colours — a cake that feels like them.",
  },
  {
    slug: "wedding",
    name: "Weddings",
    description:
      "Tiered, refined and designed around your day, from tasting to the final tier.",
  },
  {
    slug: "anniversary",
    name: "Anniversaries",
    description:
      "A quieter kind of celebration cake, made for two or for everyone who knows you.",
  },
  {
    slug: "kids",
    name: "Kids’ parties",
    description:
      "Playful themes and bright ideas, baked to be loved before the first slice.",
  },
  {
    slug: "celebration",
    name: "Every other reason",
    description:
      "Promotions, farewells, new homes, Tuesdays. If it’s worth marking, it’s worth a cake.",
  },
];
