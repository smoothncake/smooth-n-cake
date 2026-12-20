import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: ["/", "/api/content"],
        disallow: ["/admin", "/api/admin/", "/api/chat"],
      },
      {
        userAgent: ["Googlebot", "Googlebot-Image", "Googlebot-Video", "Bingbot"],
        allow: ["/", "/api/content"],
        disallow: ["/admin", "/api/admin/", "/api/chat"],
      },
      {
        userAgent: [
          "GPTBot",
          "OAI-SearchBot",
          "ChatGPT-User",
          "ClaudeBot",
          "Claude-Web",
          "PerplexityBot",
          "Google-Extended",
          "Applebot-Extended",
          "CCBot",
        ],
        allow: ["/", "/llms.txt", "/api/content"],
        disallow: ["/admin", "/api/admin/", "/api/chat"],
      },
    ],
    sitemap: `${siteConfig.url}/sitemap.xml`,
    host: siteConfig.url,
  };
}
