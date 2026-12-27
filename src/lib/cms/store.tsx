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

const UPGRADED_CUSTOM_CAKE_IMAGES: Record<string, string> = {
  "wedding-four-tier-roses.jpg": "/images/cakes/wedding-cake.jpeg",
  "red-velvet-birthday-cake.jpg": "/images/cakes/birthday-cakes.jpg",
  "theme-camping-cake.jpg": "/images/cakes/theme-cake.jpeg",
  "kids-sprinkle-cake.jpg": "/images/cakes/kids-party-cake.jpg",
  "berry-tiered-cake.jpg": "/images/cakes/anniversary-cake.jpg",
};

const UPGRADED_CAKE_IMAGES: Record<string, string> = {
  "triple-layer": "/images/cakes/customized-triple-layer-cake.jpeg",
  "chocolate-cake": "/images/cakes/chocolate-cake.jpeg",
  "premium-chocolate-truffle": "/images/cakes/premium-chocolate-truffle.jpeg",
  rasamalai: "/images/cakes/rasmalai.jpeg",
  "kitkat-fantasy-cake": "/images/cakes/kitkat.jpeg",
  "kitkat-chocolate-truffle": "/images/cakes/kitkat.jpeg",
};
function upgradeLegacyCopy(str: string): string {
  return str
    .replace(/Signature ice cakes/gi, "Signature Fresh Cream Cakes")
    .replace(/Ice cake specialists/gi, "Fresh cream specialists")
    .replace(
      /Soft, creamy, chilled ice cakes in all your favourite flavours\./gi,
      "Light, airy sponge layered with silky whipped fresh cream in all your favourite flavours.",
    )
    .replace(/Classic ice cake/gi, "Classic Delicious Cake")
    .replace(/Chilled ice cake/gi, "Chilled Fresh Cream Cake")
    .replace(/ice cakes/gi, "fresh cream cakes")
    .replace(/ice cake/gi, "fresh cream cake");
}

export function mergeContent(
  partial: Partial<CmsSiteContent> | null | undefined,
): CmsSiteContent {
  if (!partial) return defaultSiteContent;
  const rawFeatures = partial.features
    ? {
        ...defaultSiteContent.features,
        ...partial.features,
        items: (partial.features.items ?? defaultSiteContent.features.items).map(
          (item) => ({
            title: upgradeLegacyCopy(item.title),
            body: upgradeLegacyCopy(item.body),
          }),
        ),
      }
    : defaultSiteContent.features;

  const rawGallery = partial.gallery
    ? {
        ...defaultSiteContent.gallery,
        ...partial.gallery,
        items: (partial.gallery.items ?? defaultSiteContent.gallery.items).map(
          (item) => ({
            ...item,
            title: upgradeLegacyCopy(item.title),
            category:
              item.category === "Ice cakes"
                ? "Fresh Cream Cakes"
                : item.category,
            caption: upgradeLegacyCopy(item.caption),
          }),
        ),
      }
    : defaultSiteContent.gallery;

  const rawHeroSrc = partial.hero?.imageSrc ?? "";
  const isOldDefaultHero =
    !rawHeroSrc ||
    rawHeroSrc.includes("caramel-hazelnut-crunch-cake") ||
    rawHeroSrc.includes("butterscotch-caramel-cake-hero");

  const realSavedTestimonials = Array.isArray(partial.testimonials)
    ? partial.testimonials.filter(
        (t) =>
          t.quote?.trim() &&
          t.quote.trim() !==
            "The butterscotch ice cake was super fresh and everyone loved the design!",
      )
    : [];

  return {
    ...defaultSiteContent,
    ...partial,
    flavoursHeading: partial.flavoursHeading
      ? upgradeLegacyCopy(partial.flavoursHeading)
      : defaultSiteContent.flavoursHeading,
    hero: {
      ...defaultSiteContent.hero,
      ...partial.hero,
      imageSrc: isOldDefaultHero ? defaultSiteContent.hero.imageSrc : rawHeroSrc,
    },
    features: rawFeatures,
    customCakes: {
      ...defaultSiteContent.customCakes,
      ...partial.customCakes,
      items: (
        partial.customCakes?.items ?? defaultSiteContent.customCakes.items
      ).map((item) => {
        const matched = Object.entries(UPGRADED_CUSTOM_CAKE_IMAGES).find(
          ([oldFile]) => item.imageSrc?.includes(oldFile),
        );
        return matched ? { ...item, imageSrc: matched[1] } : item;
      }),
    },
    gallery: rawGallery,
    story: {
      ...defaultSiteContent.story,
      ...partial.story,
      body: partial.story?.body
        ? upgradeLegacyCopy(partial.story.body)
        : defaultSiteContent.story.body,
    },
    promise: { ...defaultSiteContent.promise, ...partial.promise },
    orderGuide: { ...defaultSiteContent.orderGuide, ...partial.orderGuide },
    contact: {
      ...defaultSiteContent.contact,
      ...partial.contact,
      address:
        partial.contact?.address?.trim() || defaultSiteContent.contact.address,
      phone:
        partial.contact?.phone?.trim() || defaultSiteContent.contact.phone,
      instagram:
        !partial.contact?.instagram?.trim() ||
        partial.contact.instagram.includes("smooth_n_cake_official") ||
        partial.contact.instagram.includes("utm_source=qr")
          ? defaultSiteContent.contact.instagram
          : partial.contact.instagram,
    },
    popup: {
      ...defaultSiteContent.popup,
      ...partial.popup,
      body: partial.popup?.body
        ? upgradeLegacyCopy(partial.popup.body)
        : defaultSiteContent.popup.body,
    },
    videoShowcase: {
      ...defaultSiteContent.videoShowcase,
      ...partial.videoShowcase,
      items:
        Array.isArray(partial.videoShowcase?.items) &&
        partial.videoShowcase.items.length
          ? partial.videoShowcase.items.map((v, i) => ({
              ...v,
              videoSrc:
                v.videoSrc === "/videos/featured-cake-2.mp4" || (i === 1 && !v.videoSrc)
                  ? "/videos/video-2.mp4"
                  : v.videoSrc === "/videos/featured-cake-3.mp4" || (i === 2 && !v.videoSrc)
                    ? "/videos/video-3.mp4"
                    : v.videoSrc,
            }))
          : defaultSiteContent.videoShowcase.items,
    },
    cakes: Array.isArray(partial.cakes)
      ? partial.cakes.map((cake) => {
          const upgradedSrc = UPGRADED_CAKE_IMAGES[cake.slug];
          const shouldUpgrade =
            upgradedSrc &&
            (!cake.imageSrc || cake.imageSrc.includes("/images/placeholder/"));
          return {
            ...cake,
            name: upgradeLegacyCopy(cake.name),
            description: upgradeLegacyCopy(cake.description),
            imageSrc: shouldUpgrade ? upgradedSrc : cake.imageSrc,
          };
        })
      : defaultSiteContent.cakes,
    testimonials:
      realSavedTestimonials.length > 0
        ? realSavedTestimonials
        : defaultSiteContent.testimonials,
  };
}

const SiteContentContext = createContext<CmsSiteContent>(defaultSiteContent);

export function SiteContentProvider({ children }: { children: ReactNode }) {
  const [content, setContent] = useState<CmsSiteContent>(defaultSiteContent);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      // Try Cloudflare Worker /api/content first (cache-busted so new uploads show immediately)
      try {
        const res = await fetch(`/api/content?t=${Date.now()}`, {
          cache: "no-store",
        });
        if (res.ok) {
          const data = (await res.json()) as {
            content?: Partial<CmsSiteContent> | null;
          };
          if (data.content && !cancelled) {
            setContent(mergeContent(data.content));
            try {
              localStorage.setItem(LOCAL_CMS_KEY, JSON.stringify(data.content));
            } catch {
              // Ignore storage limits
            }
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
