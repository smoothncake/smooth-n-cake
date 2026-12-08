"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { galleryItems } from "@/data/gallery";
import { SectionHeading } from "@/components/shared/section-heading";
import { OrderLink } from "@/components/shared/order-link";
import { ghostCta, primaryCta } from "@/components/shared/buttons";
import { cn } from "@/lib/utils";

/**
 * Mosaic placement for the four photos: two staggered columns, each tile
 * with one larger outer corner.
 */
const tiles = [
  "col-start-1 row-span-3 row-start-1 rounded-[22px] rounded-tl-[64px] md:rounded-tl-[90px]",
  "col-start-2 row-span-2 row-start-2 rounded-[22px] rounded-tr-[48px] md:rounded-tr-[64px]",
  "col-start-1 row-span-2 row-start-4 rounded-[22px] rounded-bl-[48px] md:rounded-bl-[64px]",
  "col-start-2 row-span-3 row-start-4 rounded-[22px] rounded-br-[64px] md:rounded-br-[90px]",
];

export function Gallery() {
  const reduce = useReducedMotion();
  const items = galleryItems.slice(0, 4);

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-title"
      className="px-3 py-6 md:px-5"
    >
      <div className="bg-ink mx-auto grid max-w-[1440px] items-center gap-12 overflow-hidden rounded-[36px] px-5 py-16 md:rounded-[52px] md:px-10 md:py-24 lg:grid-cols-[1.05fr_1fr] lg:gap-20 lg:px-20">
        <ul className="mx-auto grid w-full max-w-[560px] grid-cols-2 grid-rows-[repeat(6,64px)] gap-3 sm:grid-rows-[repeat(6,92px)] md:gap-4 lg:grid-rows-[repeat(6,104px)]">
          {items.map((item, i) => (
            <motion.li
              key={item.id}
              initial={reduce ? false : { opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{
                duration: 0.6,
                delay: i * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={cn("relative overflow-hidden", tiles[i])}
            >
              <OrderLink
                details={{ cakeName: item.title }}
                aria-label={`Ask about a cake like the ${item.title}`}
                className="group relative block size-full"
              >
                <Image
                  src={item.image.src}
                  alt={item.image.alt}
                  fill
                  sizes="(min-width: 1024px) 280px, 45vw"
                  className="ease-silk object-cover transition-transform duration-[1.1s] group-hover:scale-[1.06]"
                />
                <span className="from-ink/85 absolute inset-x-0 bottom-0 bg-gradient-to-t to-transparent px-4 pt-10 pb-3.5 opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100">
                  <span className="font-display text-cream block text-lg leading-tight">
                    {item.title}
                  </span>
                </span>
                {item.image.placeholder && (
                  <span className="bg-ink/70 text-cream/90 absolute top-3 right-3 rounded-full px-2 py-0.5 text-[10px] font-semibold backdrop-blur-sm">
                    Sample photo
                  </span>
                )}
              </OrderLink>
            </motion.li>
          ))}
        </ul>

        <div className="text-center lg:text-left">
          <SectionHeading
            id="gallery-title"
            tone="dark"
            align="left"
            title="Our cake gallery"
            intro="A taste of what comes out of our kitchen, from creamy ice cakes to tall celebration tiers. See one you love? Tap it and ask us for something similar."
          />
          <div className="mt-8 flex flex-wrap justify-center gap-3 lg:justify-start">
            <OrderLink className={primaryCta}>Order a cake</OrderLink>
            <a href="#order" className={ghostCta}>
              Plan a custom cake
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
