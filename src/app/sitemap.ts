import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${siteConfig.url}/`,
      lastModified: new Date("2026-12-11T00:00:00.000Z"),
      changeFrequency: "weekly",
      priority: 1,
    },
  ];
}
