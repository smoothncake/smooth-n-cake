"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { img } from "@/data/images";
import { SectionHeading } from "@/components/shared/section-heading";
import { OrderLink } from "@/components/shared/order-link";
import { caramelCta } from "@/components/shared/buttons";
import { Smudge } from "@/components/shared/edges";
import type { ImageAsset } from "@/types/content";

const slides: {
  name: string;
  occasion: string;
  blurb: string;
  image: ImageAsset;
}[] = [
  {
    name: "Wedding cakes",
    occasion: "Wedding",
    blurb: "Tiered, elegant and designed around your day.",
    image: img.weddingRoses,
  },
  {
    name: "Birthday cakes",
    occasion: "Birthday",
    blurb: "Their favourite flavour, their age, their colours.",
    image: img.redVelvet,
  },
  {
    name: "Theme cakes",
    occasion: "Theme party",
    blurb: "Any idea you can imagine, turned into cake.",
    image: img.themeCamping,
  },
  {
    name: "Kids' party cakes",
    occasion: "Kids' party",
    blurb: "Bright, playful and loved before the first slice.",
    image: img.kidsSprinkles,
  },
  {
    name: "Anniversary cakes",
    occasion: "Anniversary",
    blurb: "A sweet way to celebrate the years together.",
    image: img.berryTier,
  },
];

const wrap = (i: number) => (i + slides.length) % slides.length;
const EASE = [0.22, 1, 0.36, 1] as const;

function SideCard({
  slide,
  side,
  onClick,
}: {
  slide: (typeof slides)[number];
  side: "left" | "right";
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`Show ${slide.name}`}
      className="group relative hidden w-[min(22vw,280px)] shrink-0 text-left md:block"
    >
      <span className="relative block">
        <span
          aria-hidden
          className={`border-caramel ease-silk absolute inset-0 rounded-[6px] border-2 transition-transform duration-700 ${
            side === "left"
              ? "-translate-x-4 -translate-y-4 group-hover:-translate-x-2 group-hover:-translate-y-2"
              : "translate-x-4 translate-y-4 group-hover:translate-x-2 group-hover:translate-y-2"
          }`}
        />
        <span className="relative block aspect-[4/5] overflow-hidden rounded-[6px]">
          <Image
            src={slide.image.src}
            alt={slide.image.alt}
            fill
            sizes="280px"
            className="ease-silk object-cover transition-transform duration-700 group-hover:scale-105"
          />
        </span>
      </span>
      <span className="font-display text-cocoa mt-6 block text-center text-xl">
        {slide.name}
      </span>
    </button>
  );
}

export function CustomCakes() {
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState(1);
  const reduce = useReducedMotion();
  const go = (d: number) => {
    setDir(d);
    setIndex((i) => wrap(i + d));
  };
  const current = slides[index];

  return (
    <section
      id="custom"
      aria-labelledby="custom-title"
      className="bg-cream relative overflow-hidden py-24 md:py-32"
    >
      <Smudge
        color="rgba(242,208,155,0.45)"
        className="top-1/3 -left-60 size-[720px]"
      />
      <Smudge
        color="rgba(232,163,58,0.16)"
        className="-right-48 bottom-0 size-[640px]"
      />
      <span
        aria-hidden
        className="font-script text-custard pointer-events-none absolute top-10 left-1/2 -translate-x-1/2 text-[22vw] leading-none whitespace-nowrap select-none"
      >
        Custom
      </span>

      <div className="relative mx-auto max-w-[1320px] px-5 md:px-10">
        <SectionHeading
          id="custom-title"
          kicker="Made for your moment"
          title="Customised cakes"
          intro="Tell us the occasion and the idea. We'll design a cake that's completely yours."
        />

        <div className="mt-14 flex items-center justify-center gap-4 md:gap-10">
          <button
            type="button"
            aria-label="Previous design"
            onClick={() => go(-1)}
            className="text-cocoa/70 hover:text-caramel grid size-12 shrink-0 place-items-center transition-colors"
          >
            <ChevronLeft className="size-10" strokeWidth={1.2} />
          </button>

          <SideCard
            slide={slides[wrap(index - 1)]}
            side="left"
            onClick={() => go(-1)}
          />

          <div className="w-full max-w-[420px] shrink-0">
            <div className="bg-custard relative aspect-[4/5] overflow-hidden rounded-[6px] shadow-[0_40px_70px_-40px_rgba(59,32,22,0.6)]">
              <AnimatePresence initial={false} custom={dir} mode="popLayout">
                <motion.div
                  key={current.name}
                  custom={dir}
                  initial={
                    reduce
                      ? { opacity: 0 }
                      : { opacity: 0, x: dir * 80, scale: 1.08 }
                  }
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={
                    reduce
                      ? { opacity: 0 }
                      : { opacity: 0, x: dir * -80, scale: 0.96 }
                  }
                  transition={{ duration: 0.7, ease: EASE }}
                  className="absolute inset-0"
                >
                  <Image
                    src={current.image.src}
                    alt={current.image.alt}
                    fill
                    sizes="(min-width: 768px) 420px, 80vw"
                    className="object-cover"
                  />
                </motion.div>
              </AnimatePresence>
            </div>
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={current.name}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35 }}
                className="mt-7 text-center"
              >
                <h3 className="font-display text-cocoa text-[2rem] leading-tight">
                  {current.name}
                </h3>
                <p className="text-cocoa-soft mt-1 text-[15px]">
                  {current.blurb}
                </p>
              </motion.div>
            </AnimatePresence>
            <div className="mt-6 flex justify-center">
              <OrderLink
                details={{
                  occasion: current.occasion,
                  cakeName: "Customised cake",
                }}
                className={caramelCta}
              >
                Plan my {current.name.replace(/ cakes$/, "").toLowerCase()} cake
              </OrderLink>
            </div>
          </div>

          <SideCard
            slide={slides[wrap(index + 1)]}
            side="right"
            onClick={() => go(1)}
          />

          <button
            type="button"
            aria-label="Next design"
            onClick={() => go(1)}
            className="text-cocoa/70 hover:text-caramel grid size-12 shrink-0 place-items-center transition-colors"
          >
            <ChevronRight className="size-10" strokeWidth={1.2} />
          </button>
        </div>
      </div>
    </section>
  );
}
