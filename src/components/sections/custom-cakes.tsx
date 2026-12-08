"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useSiteContent } from "@/lib/cms/store";
import { SectionHeading } from "@/components/shared/section-heading";
import { ScrollReveal } from "@/components/shared/scroll-reveal";
import { OrderLink } from "@/components/shared/order-link";
import { primaryCta } from "@/components/shared/buttons";
import type { CmsCustomCakeItem } from "@/lib/cms/types";

const EASE = [0.22, 1, 0.36, 1] as const;

function SideCard({
  slide,
  side,
  onClick,
}: {
  slide: CmsCustomCakeItem;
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
          className={`border-caramel/50 ease-silk absolute inset-0 rounded-[20px] border-2 transition-transform duration-700 ${
            side === "left"
              ? "-translate-x-4 -translate-y-4 group-hover:-translate-x-2 group-hover:-translate-y-2"
              : "translate-x-4 translate-y-4 group-hover:translate-x-2 group-hover:translate-y-2"
          }`}
        />
        <span className="relative block aspect-[4/5] overflow-hidden rounded-[20px]">
          <Image
            src={slide.imageSrc}
            alt={slide.imageAlt || slide.name}
            fill
            sizes="280px"
            className="ease-silk object-cover transition-transform duration-700 group-hover:scale-105"
          />
        </span>
      </span>
      <span className="font-display text-cocoa mt-6 block text-center text-[1.6rem]">
        {slide.name}
      </span>
    </button>
  );
}

export function CustomCakes() {
  const { customCakes } = useSiteContent();
  const slides = customCakes.items;
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState(1);
  const reduce = useReducedMotion();

  if (!slides.length) return null;

  const wrap = (i: number) => (i + slides.length) % slides.length;
  const safeIndex = index % slides.length;
  const go = (d: number) => {
    setDir(d);
    setIndex((i) => wrap(i + d));
  };
  const current = slides[safeIndex];

  return (
    <section
      id="custom"
      aria-labelledby="custom-title"
      className="relative overflow-hidden py-24 md:py-32"
    >
      <ScrollReveal className="relative mx-auto max-w-[1320px] px-5 md:px-10">
        <SectionHeading
          id="custom-title"
          title={customCakes.title}
          intro={customCakes.intro}
        />

        <div className="mt-14 flex items-center justify-center gap-4 md:gap-10">
          <button
            type="button"
            aria-label="Previous design"
            onClick={() => go(-1)}
            className="text-cocoa/60 hover:text-caramel grid size-12 shrink-0 place-items-center transition-colors"
          >
            <ChevronLeft className="size-10" strokeWidth={1.2} />
          </button>

          <SideCard
            slide={slides[wrap(safeIndex - 1)]}
            side="left"
            onClick={() => go(-1)}
          />

          <div className="w-full max-w-[420px] shrink-0">
            <div className="bg-vanilla relative aspect-[4/5] overflow-hidden rounded-[28px] shadow-[0_40px_70px_-36px_rgba(42,26,16,0.55)]">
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
                    src={current.imageSrc}
                    alt={current.imageAlt || current.name}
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
                <h3 className="font-display text-cocoa text-[2.5rem] leading-tight">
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
                className={primaryCta}
              >
                Plan my {current.name.replace(/ cakes$/, "").toLowerCase()} cake
              </OrderLink>
            </div>
          </div>

          <SideCard
            slide={slides[wrap(safeIndex + 1)]}
            side="right"
            onClick={() => go(1)}
          />

          <button
            type="button"
            aria-label="Next design"
            onClick={() => go(1)}
            className="text-cocoa/60 hover:text-caramel grid size-12 shrink-0 place-items-center transition-colors"
          >
            <ChevronRight className="size-10" strokeWidth={1.2} />
          </button>
        </div>
      </ScrollReveal>
    </section>
  );
}
