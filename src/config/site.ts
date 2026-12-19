/**
 * Business configuration. Contact details stay empty until confirmed by the
 * owner — never invent them. Empty values render as "to be added" in the footer.
 */
export const siteConfig = {
  name: "Smooth n' Cake",
  tagline:
    "Handbake with love. Customise it to your liking. Freshly baked every day.",
  description:
    "Homemade fresh cream cakes and customised cakes — butterscotch, blueberry and more, handbaked with love and freshly baked every day.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://smoothncake.in",
  contact: {
    address: "" as string,
    phone: "" as string,
    email: "" as string,
  },
  social: {
    instagram:
      "https://www.instagram.com/smoothnkarthik?utm_source=qr&bqrl=MW0ybHJhb3F3c2Rsdw==" as string,
    facebook: "" as string,
    youtube: "" as string,
  },
};
