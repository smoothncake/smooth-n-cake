"use client";

import { useState } from "react";
import { useSiteContent } from "@/lib/cms/store";
import { SectionHeading } from "@/components/shared/section-heading";
import { ScrollDepth, ScrollReveal } from "@/components/shared/scroll-reveal";
import { OrderLink } from "@/components/shared/order-link";
import { heroCta } from "@/components/shared/buttons";
import PolaroidLineCarousel, {
  type Slide,
} from "@/components/ui/polaroid-line-carousel";

/** Past cakes as instant photos pegged to a line, in a full-screen toffee band. */
export function Gallery() {
  const { gallery } = useSiteContent();
  const [active, setActive] = useState(0);
  const items = gallery.items;
  const current = items[active] ?? items[0];

  const slides: Slide[] = items.map((g) => ({
    image: g.imageSrc,
    alt: g.imageAlt || g.title,
    title: g.title,
    caption: g.caption,
  }));

  if (!slides.length) return null;

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-title"
      className="bg-toffee flex min-h-[100svh] scroll-mt-0 flex-col justify-center overflow-hidden py-16 md:py-20"
    >
      <ScrollReveal className="w-full">
        <SectionHeading
          id="gallery-title"
          title={gallery.title}
          className="px-5"
        />
        <ScrollDepth>
          <PolaroidLineCarousel
            key={slides.length}
            slides={slides}
            height="clamp(440px, 58svh, 600px)"
            cardWidth={280}
            sag={40}
            autoplay={5000}
            string="var(--color-caramel)"
            background="transparent"
            ink="var(--color-cocoa)"
            onChange={setActive}
            ariaLabel="Cake gallery"
            className="-mt-4"
            style={{
              ["--pl-display-font" as string]: "var(--font-display)",
              ["--pl-ui-font" as string]: "var(--font-sans)",
            }}
          />
        </ScrollDepth>
        <div className="flex justify-center px-5 pt-2">
          <OrderLink details={{ cakeName: current?.title }} className={heroCta}>
            Order a cake like this
          </OrderLink>
        </div>
      </ScrollReveal>
    </section>
  );
}
