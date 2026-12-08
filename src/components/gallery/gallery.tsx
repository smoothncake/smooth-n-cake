"use client";

import { useState } from "react";
import { galleryItems } from "@/data/gallery";
import { SectionHeading } from "@/components/shared/section-heading";
import { OrderLink } from "@/components/shared/order-link";
import { heroCta } from "@/components/shared/buttons";
import PolaroidLineCarousel, {
  type Slide,
} from "@/components/ui/polaroid-line-carousel";

const slides: Slide[] = galleryItems.map((g) => ({
  image: g.image.src,
  alt: g.image.alt,
  title: g.title,
  caption: g.image.placeholder ? `${g.caption} (Sample photo)` : g.caption,
}));

/** Past cakes as instant photos pegged to a line, in a full-screen toffee band. */
export function Gallery() {
  const [active, setActive] = useState(0);
  const current = galleryItems[active];

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-title"
      className="bg-toffee flex min-h-[100svh] scroll-mt-0 flex-col justify-center overflow-hidden py-16 md:py-20"
    >
      <div className="w-full">
        <SectionHeading
          id="gallery-title"
          title="Our cake gallery"
          intro="Drag the line or use the arrows to look through cakes from our kitchen."
          className="px-5"
        />
        <PolaroidLineCarousel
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
        <div className="flex justify-center px-5 pt-2">
          <OrderLink details={{ cakeName: current?.title }} className={heroCta}>
            Order a cake like this
          </OrderLink>
        </div>
      </div>
    </section>
  );
}
