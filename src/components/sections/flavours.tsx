"use client";

import { useState } from "react";
import { Search, X } from "lucide-react";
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
  const [search, setSearch] = useState("");
  const [active, setActive] = useState(0);

  const q = search.trim().toLowerCase();
  const compactQ = q.replace(/\s+/g, "");

  const filtered = q
    ? cakes.filter((c) => {
        const hay = `${c.name} ${c.category} ${c.description}`.toLowerCase();
        return hay.includes(q) || hay.replace(/\s+/g, "").includes(compactQ);
      })
    : cakes.filter((c) => c.category === activeCategory);

  const visibleCakes = q ? filtered : filtered.length ? filtered : cakes;
  const cake = visibleCakes[active] ?? visibleCakes[0];

  const slides: CoverflowSlide[] = visibleCakes.map((c) => ({
    src: c.imageSrc,
    alt: c.imageAlt || c.name,
    title: c.name,
  }));

  function selectCategory(category: Category) {
    setSearch("");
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
          const isSelected = !q && activeCategory === category;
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

      {/* Quick Cake Search across all categories */}
      <div className="mx-auto mt-4 max-w-sm px-5">
        <div className="relative">
          <Search className="text-cocoa-soft pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2" />
          <input
            type="search"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setActive(0);
            }}
            placeholder="Search cake flavours (e.g. Butterscotch)…"
            aria-label="Search signature cake flavours"
            className="border-cocoa/15 text-cocoa placeholder:text-cocoa-soft/75 focus:border-caramel w-full rounded-full border bg-white py-2 pr-9 pl-10 text-[13.5px] shadow-xs outline-none transition-colors"
          />
          {search && (
            <button
              type="button"
              onClick={() => {
                setSearch("");
                setActive(0);
              }}
              aria-label="Clear cake search"
              className="text-cocoa-soft hover:text-cocoa absolute top-1/2 right-3 -translate-y-1/2 rounded-full p-0.5"
            >
              <X className="size-4" />
            </button>
          )}
        </div>
      </div>

      {visibleCakes.length === 0 ? (
        <div className="mx-auto mt-8 max-w-md px-5 text-center">
          <p className="text-cocoa-soft text-[15px]">
            No cakes found for &ldquo;{search}&rdquo;.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearch("");
              setActive(0);
            }}
            className="text-caramel mt-2 text-[14px] font-bold underline"
          >
            Show all flavours
          </button>
        </div>
      ) : (
        <>
          <ScrollDepth>
            <CoverflowCarousel
              key={`${q ? `search:${q}` : activeCategory}-${visibleCakes.map((c) => `${c.slug}:${c.imageSrc}`).join("|")}`}
              slides={slides}
              label={`${q ? "Matching" : activeCategory} fresh cream cakes`}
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
        </>
      )}
    </section>
  );
}
