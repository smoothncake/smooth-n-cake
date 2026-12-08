/**
 * Business configuration. Contact details are intentionally empty until
 * confirmed by the owner — never invent them.
 */
export const siteConfig = {
  name: "Smooth n' Cake",
  description:
    "Homemade custom cakes for birthdays, weddings and every celebration — designed with you, baked by hand.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  contact: {
    email: "",
    address: "",
    instagram: "",
  },
} as const;
