"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { galleryCategories, galleryItems } from "@/data/gallery";
import { SectionHeading } from "@/components/shared/section-heading";
import { OrderLink } from "@/components/shared/order-link";
import { Smudge, blend } from "@/components/shared/edges";
import { caramelCta } from "@/components/shared/buttons";
import { cn } from "@/lib/utils";

type Filter = (typeof galleryCategories)[number];

function SampleTag() {
  return (
    <span className="bg-cocoa/70 text-cream/90 absolute top-3 left-3 rounded-full px-2.5 py-1 text-[11px] font-bold tracking-wide backdrop-blur-sm">
      Sample photo
    </span>
  );
}

export function Gallery() {
  const reduce = useReducedMotion();
  const [filter, setFilter] = useState<Filter>("All");
  const [open, setOpen] = useState<number | null>(null);

  const items = useMemo(
    () =>
      filter === "All"
        ? galleryItems
        : galleryItems.filter((g) => g.category === filter),
    [filter],
  );
  const current = open !== null ? items[open] : null;

  const step = useCallback(
    (d: number) =>
      setOpen((i) => (i === null ? i : (i + d + items.length) % items.length)),
    [items.length],
  );

  useEffect(() => {
    if (open === null) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, step]);

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-title"
      className="relative overflow-hidden pt-16 pb-28 md:pt-20 md:pb-36"
      style={{ background: blend.custardHoneyCream }}
    >
      <Smudge
        color="rgba(166,90,18,0.10)"
        className="top-40 -right-52 size-[700px]"
      />
      <Smudge
        color="rgba(232,163,58,0.18)"
        className="top-[45%] -left-60 size-[640px]"
      />
      <Smudge
        color="rgba(166,90,18,0.07)"
        className="bottom-0 left-1/3 size-[560px]"
      />

      <div className="relative mx-auto max-w-[1400px] px-5 md:px-10">
        <SectionHeading
          id="gallery-title"
          kicker="Fresh from our kitchen"
          title="Our cake gallery"
          intro="A look at cakes we've made for birthdays, weddings and every kind of celebration. See one you love? Ask us for something similar."
        />

        <div
          role="tablist"
          aria-label="Filter gallery"
          className="no-scrollbar mx-auto mt-10 flex max-w-full justify-start gap-2 overflow-x-auto px-1 sm:justify-center"
        >
          {galleryCategories.map((c) => (
            <button
              key={c}
              type="button"
              role="tab"
              aria-selected={filter === c}
              onClick={() => setFilter(c)}
              className={cn(
                "relative min-h-11 shrink-0 rounded-full px-5 text-[15px] font-bold transition-colors duration-300",
                filter === c ? "text-cream" : "text-cocoa/70 hover:text-cocoa",
              )}
            >
              {filter === c && (
                <motion.span
                  layoutId="gallery-pill"
                  className="bg-caramel absolute inset-0 rounded-full"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                />
              )}
              <span className="relative">{c}</span>
            </button>
          ))}
        </div>

        <motion.ul
          layout
          className="mt-12 columns-2 gap-4 md:columns-3 md:gap-5 xl:columns-4"
        >
          <AnimatePresence mode="popLayout">
            {items.map((item, i) => (
              <motion.li
                key={item.id}
                layout
                initial={reduce ? false : { opacity: 0, y: 30, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{
                  duration: 0.55,
                  delay: reduce ? 0 : (i % 8) * 0.04,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="mb-4 break-inside-avoid md:mb-5"
              >
                <button
                  type="button"
                  onClick={() => setOpen(i)}
                  aria-label={`View ${item.title}`}
                  className="group bg-honey relative block w-full overflow-hidden rounded-[22px] shadow-[0_24px_50px_-34px_rgba(59,32,22,0.55)]"
                >
                  <Image
                    src={item.image.src}
                    alt={item.image.alt}
                    width={item.image.width}
                    height={item.image.height}
                    sizes="(min-width: 1280px) 25vw, (min-width: 768px) 33vw, 50vw"
                    className="ease-silk h-auto w-full transition-transform duration-[1.1s] group-hover:scale-[1.07]"
                  />
                  <span className="from-toffee-deep/85 via-toffee-deep/10 absolute inset-0 bg-gradient-to-t to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100" />
                  <span className="ease-silk absolute inset-x-0 bottom-0 flex translate-y-3 items-end justify-between gap-3 p-4 text-left opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 md:p-5">
                    <span>
                      <span className="text-butterscotch block text-[12px] font-bold tracking-wide">
                        {item.category}
                      </span>
                      <span className="font-display text-cream block text-lg leading-tight md:text-xl">
                        {item.title}
                      </span>
                    </span>
                    <span className="bg-cream text-cocoa grid size-10 shrink-0 place-items-center rounded-full">
                      <Expand className="size-4" />
                    </span>
                  </span>
                  {item.image.placeholder && <SampleTag />}
                </button>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {current && open !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={current.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="bg-toffee-deep/95 fixed inset-0 z-[70] flex items-center justify-center p-4 backdrop-blur-sm md:p-10"
            onClick={() => setOpen(null)}
          >
            <div
              className="relative grid w-full max-w-6xl items-center gap-6 md:grid-cols-[1.4fr_1fr] md:gap-12"
              onClick={(e) => e.stopPropagation()}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="relative mx-auto h-[56vh] w-full overflow-hidden rounded-[24px] md:h-[78vh]"
                >
                  <Image
                    src={current.image.src}
                    alt={current.image.alt}
                    fill
                    sizes="(min-width: 768px) 60vw, 92vw"
                    className="object-contain"
                  />
                </motion.div>
              </AnimatePresence>
              <div className="text-cream">
                <p className="text-butterscotch text-[13px] font-bold tracking-wide">
                  {current.category}
                  {current.image.placeholder && (
                    <span className="text-cream/50 ml-3 font-semibold">
                      · Sample photo
                    </span>
                  )}
                </p>
                <h3 className="font-display mt-2 text-[clamp(1.8rem,3vw,2.6rem)] leading-tight">
                  {current.title}
                </h3>
                <p className="text-cream/75 mt-4 max-w-sm text-[16px] leading-relaxed">
                  Love this design? We can bake something similar in your choice
                  of flavour, size and colours.
                </p>
                <OrderLink
                  details={{
                    cakeName: `Something similar to: ${current.title}`,
                    occasion: current.category,
                  }}
                  className={cn(caramelCta, "mt-8")}
                >
                  Order something similar
                </OrderLink>
                <div className="mt-10 flex items-center gap-3">
                  <button
                    type="button"
                    aria-label="Previous cake"
                    onClick={() => step(-1)}
                    className="border-cream/25 hover:bg-cream hover:text-cocoa grid size-12 place-items-center rounded-full border transition-colors"
                  >
                    <ChevronLeft className="size-5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next cake"
                    onClick={() => step(1)}
                    className="border-cream/25 hover:bg-cream hover:text-cocoa grid size-12 place-items-center rounded-full border transition-colors"
                  >
                    <ChevronRight className="size-5" />
                  </button>
                  <span className="text-cream/60 ml-2 text-[14px]">
                    {open + 1} / {items.length}
                  </span>
                </div>
              </div>
              <button
                type="button"
                aria-label="Close"
                autoFocus
                onClick={() => setOpen(null)}
                className="bg-cream text-cocoa absolute -top-2 right-0 grid size-12 place-items-center rounded-full transition-transform hover:rotate-90 md:-top-4 md:-right-4"
              >
                <X className="size-5" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
