"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { defaultSiteContent } from "@/lib/cms/defaults";
import type { CmsSiteContent } from "@/lib/cms/types";

export const LOCAL_CMS_KEY = "snc-cms-published-v1";

function mergeContent(
  partial: Partial<CmsSiteContent> | null | undefined,
): CmsSiteContent {
  if (!partial) return defaultSiteContent;
  return {
    ...defaultSiteContent,
    ...partial,
    hero: { ...defaultSiteContent.hero, ...partial.hero },
    features: { ...defaultSiteContent.features, ...partial.features },
    customCakes: { ...defaultSiteContent.customCakes, ...partial.customCakes },
    gallery: { ...defaultSiteContent.gallery, ...partial.gallery },
    story: { ...defaultSiteContent.story, ...partial.story },
    promise: { ...defaultSiteContent.promise, ...partial.promise },
    orderGuide: { ...defaultSiteContent.orderGuide, ...partial.orderGuide },
    contact: { ...defaultSiteContent.contact, ...partial.contact },
    popup: { ...defaultSiteContent.popup, ...partial.popup },
    videoShowcase: {
      ...defaultSiteContent.videoShowcase,
      ...partial.videoShowcase,
      items:
        Array.isArray(partial.videoShowcase?.items) &&
        partial.videoShowcase.items.length
          ? partial.videoShowcase.items
          : defaultSiteContent.videoShowcase.items,
    },
    cakes: Array.isArray(partial.cakes)
      ? partial.cakes
      : defaultSiteContent.cakes,
    testimonials: Array.isArray(partial.testimonials)
      ? partial.testimonials
      : defaultSiteContent.testimonials,
  };
}

const SiteContentContext = createContext<CmsSiteContent>(defaultSiteContent);

export function SiteContentProvider({ children }: { children: ReactNode }) {
  const [content, setContent] = useState<CmsSiteContent>(defaultSiteContent);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      // Try Cloudflare Worker /api/content first
      try {
        const res = await fetch("/api/content", { cache: "no-store" });
        if (res.ok) {
          const data = (await res.json()) as {
            content?: Partial<CmsSiteContent> | null;
          };
          if (data.content && !cancelled) {
            setContent(mergeContent(data.content));
            return;
          }
        }
      } catch {
        // Fallback to localStorage below
      }

      try {
        const raw = localStorage.getItem(LOCAL_CMS_KEY);
        if (raw && !cancelled) {
          setContent(mergeContent(JSON.parse(raw) as Partial<CmsSiteContent>));
        }
      } catch {
        // Ignore malformed local storage
      }
    }

    void load();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <SiteContentContext.Provider value={content}>
      {children}
    </SiteContentContext.Provider>
  );
}

export function useSiteContent() {
  return useContext(SiteContentContext);
}
