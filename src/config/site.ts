/**
 * Business configuration. Contact details confirmed by the owner.
 */
export const siteConfig = {
  name: "Smooth n' Cake",
  tagline:
    "Handbake with love. Customise it to your liking. Freshly baked every day.",
  description:
    "Homemade fresh cream cakes and customised cakes — butterscotch, blueberry and more, handbaked with love and freshly baked every day in Tiruchirappalli.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://smoothncake.in",
  contact: {
    address:
      "Vanjinathan Nagar, Dheeran Nagar, Karumandapam, Tiruchirappalli, Tamil Nadu 620102",
    mapsUrl:
      "https://www.google.com/maps/dir//Smooth+n'+cake,+Vanjinathan+nagar,+Dheeran+Nagar,+Karumandapam,+Tiruchirappalli,+Tamil+Nadu+620102/@10.7948484,78.6550391,17z/data=!4m16!1m7!3m6!1s0x3baaf5fbe653d5fb:0x97f131090e1286f6!2sSmooth+n'+cake!8m2!3d10.7948431!4d78.657614!16s%2Fg%2F11k9khbg_4!4m7!1m0!1m5!1m1!1s0x3baaf5fbe653d5fb:0x97f131090e1286f6!2m2!1d78.657614!2d10.7948431?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D",
    phone: "+91 80983 34222",
    email: "" as string,
  },
  social: {
    instagram: "https://www.instagram.com/smooth_n_cake_official/" as string,
    instagramCanonical:
      "https://www.instagram.com/smooth_n_cake_official/" as string,
    justdial:
      "https://www.justdial.com/trichy/smooth-n-cake-dheeran-nagar/0431PX431-X431-230328204715-T6L3_BZDET" as string,
    facebook: "https://www.facebook.com/smoothncake/" as string,
    youtube: "" as string,
  },
};
