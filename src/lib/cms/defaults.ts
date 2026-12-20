import { cakes } from "@/data/cakes";
import { galleryItems } from "@/data/gallery";
import { img } from "@/data/images";
import { siteConfig } from "@/config/site";
import { whatsappConfig } from "@/config/whatsapp";
import type { CmsSiteContent } from "@/lib/cms/types";

export const defaultSiteContent: CmsSiteContent = {
  hero: {
    line1: "Sweet Moments,",
    line2: "Beautifully Baked.",
    subtitle:
      "Butterscotch, blueberry and more, or a cake designed entirely around your celebration. Handbaked with love, freshly baked every day.",
    ctaLabel: "Order your cake",
    imageSrc: img.heroCaramel.src,
  },
  flavoursHeading: "Signature Fresh Cream Cakes",
  features: {
    title: "Why choose us?",
    items: [
      {
        title: "Handbaked with love",
        body: "Every cake is made by hand, never on a production line.",
      },
      {
        title: "Customised to you",
        body: "Your flavour, your colours, your message, your design.",
      },
      {
        title: "Freshly baked daily",
        body: "Baked fresh every day, so it tastes its best on yours.",
      },
      {
        title: "Fresh cream specialists",
        body: "Light, airy sponge layered with silky whipped fresh cream in all your favourite flavours.",
      },
    ],
  },
  customCakes: {
    title: "Customised cakes",
    intro:
      "Tell us the occasion and the idea. We'll design a cake that's completely yours.",
    items: [
      {
        name: "Wedding cakes",
        occasion: "Wedding",
        blurb: "Tiered, elegant and designed around your day.",
        imageSrc: img.weddingRoses.src,
        imageAlt: img.weddingRoses.alt,
      },
      {
        name: "Birthday cakes",
        occasion: "Birthday",
        blurb: "Their favourite flavour, their age, their colours.",
        imageSrc: img.customBirthday.src,
        imageAlt: img.customBirthday.alt,
      },
      {
        name: "Theme cakes",
        occasion: "Theme party",
        blurb: "Any idea you can imagine, turned into cake.",
        imageSrc: img.themeCamping.src,
        imageAlt: img.themeCamping.alt,
      },
      {
        name: "Kids' party cakes",
        occasion: "Kids' party",
        blurb: "Bright, playful and loved before the first slice.",
        imageSrc: img.customKidsParty.src,
        imageAlt: img.customKidsParty.alt,
      },
      {
        name: "Anniversary cakes",
        occasion: "Anniversary",
        blurb: "A sweet way to celebrate the years together.",
        imageSrc: img.customAnniversary.src,
        imageAlt: img.customAnniversary.alt,
      },
    ],
  },
  gallery: {
    title: "Our cake gallery",
    items: galleryItems.map((g) => ({
      id: g.id,
      title: g.title,
      category: g.category,
      caption: g.caption,
      imageSrc: g.image.src,
      imageAlt: g.image.alt,
    })),
  },
  story: {
    title: "A little bakery with a lot of love in every layer",
    body: "Smooth n' Cake is all about soft, creamy fresh cream cakes and cakes made exactly your way. The words on our wall are the promise behind every order.",
    imageSrc: img.mural.src,
  },
  promise: {
    title: "Our Promise",
    intro: "There's no secret spell—only honest, hard work!",
    items: [
      {
        title: "ON-TIME DELIVERY",
        body: "Because no one likes late surprises.",
      },
      {
        title: "CUSTOM DESIGNS",
        body: "Wishes come in all shapes and sizes.",
      },
      {
        title: "HANDBAKED WITH LOVE",
        body: "You can close your eyes and trust us.",
      },
      {
        title: "BAKED FRESH",
        body: "Spreading smiles, one slice at a time.",
      },
    ],
  },
  orderGuide: {
    title: "Order your cake",
    intro:
      "Our cake assistant takes your order in about a minute—no long forms, just a quick chat that prepares your WhatsApp message.",
    ctaLabel: "Open the cake assistant",
  },
  contact: {
    tagline: siteConfig.tagline,
    address: siteConfig.contact.address,
    phone: siteConfig.contact.phone,
    email: siteConfig.contact.email,
    instagram: siteConfig.social.instagram,
    whatsappNumber: whatsappConfig.number,
  },
  cakes: cakes.map((c) => ({
    slug: c.slug,
    name: c.name,
    category: c.categories[0] ?? "Flavours",
    description: c.description,
    price: "",
    imageSrc: c.image.src,
    imageAlt: c.image.alt,
    featured: Boolean(c.featured),
  })),
  testimonials: [
    {
      id: "t1",
      author: "Nirav's Family",
      occasion: "Two-Tier Butterscotch Birthday Cake",
      quote:
        "The butterscotch cake was absolutely delicious! The taste was amazing, fresh, and perfectly sweet. Everyone loved it, and it made the birthday even more special. Thank you so much!",
      rating: 5,
    },
    {
      id: "t2",
      author: "Raja Sudhakar",
      occasion: "Rainbow Birthday Cake",
      quote:
        "The cake was so delicious. Everyone liked the Rainbow Cake. The taste was really good and yummy. Thank you for your wonderful preparation!",
      rating: 5,
    },
    {
      id: "t3",
      author: "Happy Customer",
      occasion: "Custom Floral Celebration Cake",
      quote:
        "The cake was absolutely delicious and incredibly moist! It was so tasty and fresh, there wasn't a single crumb left. Thank you so much!",
      rating: 5,
    },
    {
      id: "t4",
      author: "Happy Customer",
      occasion: "Three-Tier Celebration Cake",
      quote:
        "The cake was really very tasty, everyone who tasted it said it was very good. Thank you!",
      rating: 5,
    },
  ],
  popup: {
    enabled: false,
    badge: "Special Offer",
    title: "Custom Celebration Cakes — Book Early!",
    body: "Order your signature fresh cream cake or custom theme cake today and let us craft something unforgettable for your celebration.",
    imageSrc: img.heroCaramel.src,
    ctaText: "Order your cake",
    ctaAction: "chat",
  },
  videoShowcase: {
    enabled: true,
    videoSrc: "/videos/featured-cake.mp4",
    title: "Signature Celebration Cake",
    description:
      "Handbaked with love, layered with fresh cream and crafted around your celebration.",
    price: "₹850 / kg",
    ctaLabel: "Order This Cake",
    items: [
      {
        id: "v1",
        videoSrc: "/videos/featured-cake.mp4",
        title: "Signature Celebration Cake",
        description:
          "Handbaked with love, layered with silky fresh cream and crafted around your celebration.",
        price: "₹850 / kg",
        ctaLabel: "Order on WhatsApp",
      },
      {
        id: "v2",
        videoSrc: "/videos/video-2.mp4",
        title: "Layered Chocolate Truffle",
        description:
          "Rich chocolate sponge with velvety ganache and hand-finished celebration details.",
        price: "₹950 / kg",
        ctaLabel: "Order on WhatsApp",
      },
      {
        id: "v3",
        videoSrc: "/videos/video-3.mp4",
        title: "Custom Fresh Cream Delight",
        description:
          "Soft vanilla sponge, whipped fresh cream, and custom toppings made fresh to order.",
        price: "₹800 / kg",
        ctaLabel: "Order on WhatsApp",
      },
    ],
  },
};
