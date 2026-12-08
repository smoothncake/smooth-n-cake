"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { ChevronLeft, ChevronRight, Plus } from "lucide-react";
import { cakes } from "@/data/cakes";
import { SectionHeading } from "@/components/shared/section-heading";
import { OrderLink } from "@/components/shared/order-link";
import { Smudge, blend } from "@/components/shared/edges";
import { cn } from "@/lib/utils";

export function Flavours() {
  const trackRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const [pages, setPages] = useState(1);

  const update = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const card = el.firstElementChild as HTMLElement | null;
    const step = card ? card.offsetWidth + 24 : el.clientWidth;
    const perView = Math.max(1, Math.round(el.clientWidth / step));
    setPages(Math.max(1, cakes.length - perView + 1));
    setActive(Math.round(el.scrollLeft / step));
  }, []);

  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [update]);

  const scrollTo = (i: number) => {
    const el = trackRef.current;
    const card = el?.firstElementChild as HTMLElement | null;
    if (!el || !card) return;
    el.scrollTo({
      left: i * (card.offsetWidth + 24),
      behavior: reduce ? "auto" : "smooth",
    });
  };

  return (
    <section
      id="flavours"
      aria-labelledby="flavours-title"
      className="relative overflow-hidden pt-20 pb-28 md:pt-24 md:pb-36"
      style={{ background: blend.creamHoneyCream }}
    >
      <Smudge
        color="rgba(166,90,18,0.10)"
        className="-top-20 -right-40 size-[620px]"
      />
      <Smudge
        color="rgba(232,163,58,0.22)"
        className="top-1/3 -left-60 size-[560px]"
      />

      <div className="mx-auto max-w-[1320px] px-5 md:px-10">
        <div className="flex flex-col items-center gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            id="flavours-title"
            kicker="Our speciality"
            title="What will you wish for?"
            intro="Soft, creamy ice cakes in the flavours everyone asks for, made fresh to order."
            align="left"
            className="text-center md:text-left"
          />
          <div className="flex gap-3">
            {[
              {
                icon: ChevronLeft,
                label: "Previous flavours",
                to: active - 1,
                disabled: active <= 0,
              },
              {
                icon: ChevronRight,
                label: "Next flavours",
                to: active + 1,
                disabled: active >= pages - 1,
              },
            ].map(({ icon: Icon, label, to, disabled }) => (
              <button
                key={label}
                type="button"
                aria-label={label}
                disabled={disabled}
                onClick={() => scrollTo(to)}
                className="border-cocoa/15 bg-cream text-cocoa hover:border-caramel hover:bg-caramel hover:text-cream grid size-12 place-items-center rounded-full border-2 transition-colors duration-300 disabled:pointer-events-none disabled:opacity-35"
              >
                <Icon className="size-5" />
              </button>
            ))}
          </div>
        </div>
      </div>

      <div
        ref={trackRef}
        onScroll={update}
        className="no-scrollbar mt-12 flex snap-x snap-mandatory scroll-px-5 gap-6 overflow-x-auto scroll-smooth px-5 pt-2 pb-14 md:scroll-px-[max(2.5rem,calc((100vw-1320px)/2+2.5rem))] md:px-[max(2.5rem,calc((100vw-1320px)/2+2.5rem))]"
      >
        {cakes.map((cake, i) => (
          <motion.article
            key={cake.slug}
            initial={reduce ? false : { opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-5% 0px" }}
            transition={{
              duration: 0.7,
              delay: (i % 4) * 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="group bg-cream ease-silk flex w-[78vw] shrink-0 snap-start flex-col rounded-[32px] p-3 shadow-[0_24px_48px_-30px_rgba(59,32,22,0.45)] transition-transform duration-500 hover:-translate-y-2 sm:w-[340px]"
          >
            <div className="bg-honey-deep relative aspect-square overflow-hidden rounded-[24px]">
              <Image
                src={cake.image.src}
                alt={cake.image.alt}
                fill
                sizes="(min-width: 640px) 340px, 78vw"
                className="ease-silk object-cover transition-transform duration-[1.2s] group-hover:scale-[1.08]"
              />
              <span className="bg-cream/95 text-caramel absolute top-4 left-4 rounded-full px-3 py-1 text-[12px] font-extrabold tracking-wide">
                Ice cake
              </span>
            </div>
            <div className="flex flex-1 flex-col px-3 pt-5 pb-3">
              <h3 className="font-display text-cocoa text-[1.7rem] leading-tight">
                {cake.name}
              </h3>
              <p className="text-cocoa-soft mt-2 flex-1 text-[15px] leading-relaxed">
                {cake.description}
              </p>
              <div className="mt-5 flex items-center justify-between">
                <span className="text-cocoa-soft text-[13px] font-bold">
                  Made to order
                </span>
                <OrderLink
                  details={{ cakeName: `${cake.name} ice cake` }}
                  aria-label={`Order ${cake.name} ice cake`}
                  className="bg-caramel text-cream hover:bg-caramel-deep grid size-11 place-items-center rounded-full transition-transform duration-300 group-hover:rotate-90"
                >
                  <Plus className="size-5" />
                </OrderLink>
              </div>
            </div>
          </motion.article>
        ))}
      </div>

      <div
        className="mt-6 flex justify-center gap-2"
        role="tablist"
        aria-label="Flavour pages"
      >
        {Array.from({ length: pages }).map((_, i) => (
          <button
            key={i}
            type="button"
            role="tab"
            aria-selected={i === active}
            aria-label={`Go to flavour ${i + 1}`}
            onClick={() => scrollTo(i)}
            className={cn(
              "ease-silk h-2.5 rounded-full transition-all duration-500",
              i === active
                ? "bg-caramel w-8"
                : "bg-cocoa/20 hover:bg-cocoa/40 w-2.5",
            )}
          />
        ))}
      </div>
    </section>
  );
}
