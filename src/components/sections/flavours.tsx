"use client";

import { useState } from "react";
import { useSiteContent } from "@/lib/cms/store";
import { SectionHeading } from "@/components/shared/section-heading";
import { ScrollDepth, ScrollReveal } from "@/components/shared/scroll-reveal";
import { WhatsAppIcon } from "@/components/shared/social-icons";
import { primaryCta } from "@/components/shared/buttons";
import { buildDirectCakeOrderUrl } from "@/lib/whatsapp";
import { openChat } from "@/lib/chat-events";
import {
  CoverflowCarousel,
  type CoverflowSlide,
} from "@/components/ui/coverflow-carousel";
import { cn } from "@/lib/utils";

const CATEGORIES = [
  "Flavours",
  "Chocolate Flavours",
  "Special Cakes",
  "Special Chocolate",
] as const;

type Category = (typeof CATEGORIES)[number];

/** Fresh cream cake flavours as a 3D coverflow; each cake orders directly on WhatsApp. */
export function Flavours() {
  const { cakes, flavoursHeading, contact } = useSiteContent();
  const [activeCategory, setActiveCategory] = useState<Category>("Flavours");
  const [active, setActive] = useState(0);

  const filtered = cakes.filter((c) => c.category === activeCategory);
  const visibleCakes = filtered.length ? filtered : cakes;
  const cake = visibleCakes[active] ?? visibleCakes[0];

  const slides: CoverflowSlide[] = visibleCakes.map((c) => ({
    src: c.imageSrc,
    alt: c.imageAlt || c.name,
    title: c.name,
  }));

  function selectCategory(category: Category) {
    setActiveCategory(category);
    setActive(0);
  }

  const directWhatsappUrl = cake
    ? buildDirectCakeOrderUrl(contact.whatsappNumber, {
        name: cake.name,
        category: cake.category,
        price: cake.price,
        section: "Signature Fresh Cream Cakes",
      })
    : null;

  return (
    <section
      id="flavours"
      aria-labelledby="flavours-title"
      className="bg-sugar scroll-mt-6 overflow-x-clip pt-12 pb-12 md:pt-16 md:pb-16"
    >
      <ScrollReveal>
        <SectionHeading
          id="flavours-title"
          title={flavoursHeading}
          className="px-5"
        />
      </ScrollReveal>

      <div
        role="tablist"
        aria-label="Cake categories"
        className="mt-6 flex flex-wrap justify-center gap-2.5 px-5"
      >
        {CATEGORIES.map((category) => {
          const isSelected = activeCategory === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => selectCategory(category)}
              className={cn(
                "min-h-10 rounded-full px-5 text-[14px] font-semibold transition-all duration-300",
                isSelected
                  ? "bg-cocoa text-cream shadow-[0_10px_24px_-12px_rgba(42,26,16,0.6)]"
                  : "bg-vanilla text-cocoa hover:bg-toffee",
              )}
            >
              {category}
            </button>
          );
        })}
      </div>

      <ScrollDepth>
        <CoverflowCarousel
          key={`${activeCategory}-${visibleCakes.map((c) => `${c.slug}:${c.imageSrc}`).join("|")}`}
          slides={slides}
          label={`${activeCategory} fresh cream cakes`}
          cardWidth="clamp(190px, 25vw, 310px)"
          imageSizes="(min-width: 1024px) 310px, 60vw"
          showNavigation
          showPagination
          onSelect={setActive}
          className="mx-auto mt-4 max-w-[1440px]"
          cardClassName="rounded-[28px] bg-oat shadow-[0_30px_60px_-28px_rgba(42,26,16,0.55)]"
        />
      </ScrollDepth>

      {cake && (
        <div
          key={cake.slug}
          aria-live="polite"
          className="animate-in fade-in mx-auto mt-4 flex max-w-xl flex-col items-center px-5 text-center duration-300"
        >
          <div className="flex flex-wrap items-center justify-center gap-2">
            {cake.featured && (
              <span className="bg-caramel rounded-full px-3 py-1 text-[11px] font-bold tracking-wide text-white">
                Signature
              </span>
            )}
            {cake.price?.trim() && (
              <span className="bg-butterscotch text-ink rounded-full px-3.5 py-1 text-[12px] font-bold tracking-wide">
                {cake.price.trim()}
              </span>
            )}
          </div>
          <h3 className="font-display text-cocoa mt-2 text-[clamp(2rem,3.8vw,2.85rem)] leading-tight font-semibold">
            {cake.name}
          </h3>
          <p className="text-cocoa-soft mt-1 text-[15.5px] leading-relaxed">
            {cake.description}
          </p>
          {directWhatsappUrl ? (
            <a
              href={directWhatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Order ${cake.name} on WhatsApp`}
              className={`${primaryCta} mt-5`}
            >
              <WhatsAppIcon className="size-5" />
              Order {cake.name}
            </a>
          ) : (
            <button
              type="button"
              onClick={() => openChat({ cakeName: cake.name })}
              className={`${primaryCta} mt-5`}
            >
              Order {cake.name}
            </button>
          )}
        </div>
      )}
    </section>
  );
}
