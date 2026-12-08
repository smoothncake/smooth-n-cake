"use client";

import { useState } from "react";
import { galleryItems } from "@/data/gallery";
import { SectionHeading } from "@/components/shared/section-heading";
import { OrderLink } from "@/components/shared/order-link";
import { primaryCta } from "@/components/shared/buttons";
import PolaroidLineCarousel, {
  type Slide,
} from "@/components/ui/polaroid-line-carousel";

const slides: Slide[] = galleryItems.map((g) => ({
  image: g.image.src,
  alt: g.image.alt,
  title: g.title,
  caption: g.image.placeholder ? `${g.caption} (Sample photo)` : g.caption,
}));

/** Past cakes as instant photos pegged to a line, on a dark panel. */
export function Gallery() {
  const [active, setActive] = useState(0);
  const current = galleryItems[active];

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-title"
      className="px-3 py-6 md:px-5"
    >
      <div className="bg-ink mx-auto max-w-[1440px] overflow-hidden rounded-[36px] pt-16 md:rounded-[52px] md:pt-24">
        <SectionHeading
          id="gallery-title"
          tone="dark"
          title="Our cake gallery"
          intro="Drag the line or use the arrows to look through cakes from our kitchen."
          className="px-5"
        />
        <PolaroidLineCarousel
          slides={slides}
          height="clamp(460px, 50vw, 580px)"
          cardWidth={280}
          sag={40}
          autoplay={5000}
          string="var(--color-butterscotch)"
          background="transparent"
          ink="var(--color-cream)"
          onChange={setActive}
          ariaLabel="Cake gallery"
          className="-mt-4"
          style={{
            ["--pl-display-font" as string]: "var(--font-display)",
            ["--pl-ui-font" as string]: "var(--font-sans)",
          }}
        />
        <div className="flex justify-center px-5 pt-2 pb-14 md:pb-20">
          <OrderLink
            details={{ cakeName: current?.title }}
            className={primaryCta}
          >
            Order a cake like this
          </OrderLink>
        </div>
      </div>
    </section>
  );
}
