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
        `${siteConfig.url}/images/hero/butterscotch-caramel-cake-hero.webp`,
        `${siteConfig.url}/images/hero/caramel-hazelnut-crunch-cake.webp`,
        `${siteConfig.url}/images/cakes/chocolate-cake.jpeg`,
        `${siteConfig.url}/images/cakes/premium-chocolate-truffle.jpeg`,
        `${siteConfig.url}/images/cakes/rasmalai.jpeg`,
        `${siteConfig.url}/images/cakes/kitkat.jpeg`,
      ],
    },
  ];
}
