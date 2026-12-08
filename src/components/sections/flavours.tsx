"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { cakes } from "@/data/cakes";
import { SectionHeading } from "@/components/shared/section-heading";
import { OrderLink } from "@/components/shared/order-link";
import { primaryCta } from "@/components/shared/buttons";
import {
  CoverflowCarousel,
  type CoverflowSlide,
} from "@/components/ui/coverflow-carousel";

const SIGNATURE = new Set(["butterscotch", "blueberry"]);

const slides: CoverflowSlide[] = cakes.map((c) => ({
  src: c.image.src,
  alt: c.image.alt,
  title: c.name,
}));

/** The ice cake flavours as a 3D coverflow; the centred cake can be ordered. */
export function Flavours() {
  const [active, setActive] = useState(0);
  const cake = cakes[active];

  return (
    <section
      id="flavours"
      aria-labelledby="flavours-title"
      className="scroll-mt-6 overflow-x-clip pt-20 pb-6 md:pt-28"
    >
      <SectionHeading
        id="flavours-title"
        title="Signature ice cakes"
        intro="Soft, creamy ice cakes in the flavours everyone asks for, made fresh to order. Drag, swipe or use the arrows."
        className="px-5"
      />

      <CoverflowCarousel
        slides={slides}
        label="Ice cake flavours"
        cardWidth="clamp(190px, 26vw, 320px)"
        imageSizes="(min-width: 1024px) 320px, 60vw"
        showNavigation
        showPagination
        onSelect={setActive}
        className="mx-auto mt-6 max-w-[1440px]"
        cardClassName="rounded-[28px] bg-oat shadow-[0_30px_60px_-28px_rgba(42,26,16,0.55)]"
      />

      <div
        key={cake.slug}
        aria-live="polite"
        className="animate-in fade-in mx-auto mt-6 flex max-w-xl flex-col items-center px-5 text-center duration-300"
      >
        <div className="flex flex-wrap items-center justify-center gap-2">
          {SIGNATURE.has(cake.slug) && (
            <span className="bg-caramel rounded-full px-3 py-1 text-[11px] font-bold tracking-wide text-white">
              Signature
            </span>
          )}
          {cake.image.placeholder && (
            <span className="bg-cocoa/10 text-cocoa-soft rounded-full px-3 py-1 text-[11px] font-semibold">
              Sample photo
            </span>
          )}
        </div>
        <h3 className="font-display text-cocoa mt-2 text-[clamp(2.2rem,4vw,3rem)] leading-tight">
          {cake.name}
        </h3>
        <p className="text-cocoa-soft mt-1 text-[16px] leading-relaxed">
          {cake.description}
        </p>
        <OrderLink
          details={{ cakeName: `${cake.name} ice cake` }}
          aria-label={`Order ${cake.name} ice cake`}
          className={`${primaryCta} mt-6`}
        >
          <Plus className="size-5" strokeWidth={2.5} />
          Order {cake.name}
        </OrderLink>
      </div>
    </section>
  );
}
