import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${siteConfig.url}/`,
      lastModified: new Date("2026-12-19T00:00:00.000Z"),
      changeFrequency: "weekly",
      priority: 1,
      images: [
        `${siteConfig.url}/images/hero/og-cover.jpg`,
        `${siteConfig.url}/images/hero/new-hero.png`,
        `${siteConfig.url}/images/hero/butterscotch-caramel-cake-hero.webp`,
        `${siteConfig.url}/images/hero/blueberry-vanilla-cake-hero.webp`,
        `${siteConfig.url}/images/craftsmanship/smooth-n-cake-mural.webp`,
        `${siteConfig.url}/images/cakes/chocolate-cake.jpeg`,
        `${siteConfig.url}/images/cakes/customized-triple-layer-cake.jpeg`,
        `${siteConfig.url}/images/cakes/premium-chocolate-truffle.jpeg`,
        `${siteConfig.url}/images/cakes/rasmalai.jpeg`,
        `${siteConfig.url}/images/cakes/kitkat.jpeg`,
        `${siteConfig.url}/images/cakes/wedding-cake.jpeg`,
        `${siteConfig.url}/images/cakes/birthday-cakes.jpg`,
        `${siteConfig.url}/images/cakes/theme-cake.jpeg`,
        `${siteConfig.url}/images/cakes/kids-party-cake.jpg`,
        `${siteConfig.url}/images/cakes/anniversary-cake.jpg`,
      ],
      videos: [
        {
          title: "Signature Celebration Cake — Smooth n' Cake",
          thumbnail_loc: `${siteConfig.url}/images/hero/new-hero.png`,
          description:
            "Handbaked fresh cream celebration cake layered fresh daily in Tiruchirappalli.",
          content_loc: `${siteConfig.url}/videos/featured-cake.mp4`,
        },
        {
          title: "Layered Chocolate Truffle — Smooth n' Cake",
          thumbnail_loc: `${siteConfig.url}/images/cakes/chocolate-cake.jpeg`,
          description:
            "Rich chocolate sponge with velvety ganache and hand-finished celebration details.",
          content_loc: `${siteConfig.url}/videos/video-2.mp4`,
        },
        {
          title: "Custom Fresh Cream Delight — Smooth n' Cake",
          thumbnail_loc: `${siteConfig.url}/images/cakes/customized-triple-layer-cake.jpeg`,
          description:
            "Soft vanilla sponge with whipped fresh cream and custom toppings made fresh to order.",
          content_loc: `${siteConfig.url}/videos/video-3.mp4`,
        },
      ],
    },
  ];
}
