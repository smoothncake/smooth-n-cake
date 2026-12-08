"use client";

import { useRef, useSyncExternalStore } from "react";
import Image from "next/image";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { img } from "@/data/images";
import { cakes } from "@/data/cakes";
import { BrandBadge } from "@/components/shared/brand-badge";
import { OrderLink } from "@/components/shared/order-link";
import { primaryCta } from "@/components/shared/buttons";

const EASE = [0.22, 1, 0.36, 1] as const;
const thumbs = cakes.slice(0, 4).map((c) => c.image);

/** The photo's dark edges dissolve into the page (no visible frame). */
const photoMask =
  "linear-gradient(90deg, transparent 0%, #000 22%, #000 80%, transparent 100%), linear-gradient(180deg, transparent 0%, #000 6%, #000 86%, transparent 100%)";

const DESKTOP = "(min-width: 1024px)";
function subscribeDesktop(onChange: () => void) {
  const mq = window.matchMedia(DESKTOP);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}
/** Text drifts and fades on scroll only on desktop, where it sits beside the cake. */
function useIsDesktop() {
  return useSyncExternalStore(
    subscribeDesktop,
    () => window.matchMedia(DESKTOP).matches,
    () => false,
  );
}

export function Hero() {
  const isDesktop = useIsDesktop();
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const imageY = useTransform(
    scrollYProgress,
    [0, 1],
    ["0%", reduce ? "0%" : "14%"],
  );
  const imageScale = useTransform(
    scrollYProgress,
    [0, 1],
    [1, reduce ? 1 : 1.08],
  );
  const textY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -120]);
  const textOpacity = useTransform(
    scrollYProgress,
    [0, 0.6],
    [1, reduce ? 1 : 0],
  );

  return (
    <section
      ref={ref}
      id="top"
      className="bg-ink relative overflow-hidden lg:h-[100svh] lg:min-h-[720px]"
    >
      <div className="relative mx-auto flex max-w-[1320px] flex-col px-5 pt-28 md:px-10 lg:h-full lg:justify-center lg:pt-16">
        <motion.div
          style={isDesktop ? { y: textY, opacity: textOpacity } : undefined}
          className="relative z-10 max-w-[36rem] lg:max-w-[31rem] xl:max-w-[37rem]"
        >
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: EASE }}
            className="bg-cream/[0.06] ring-cream/10 inline-flex items-center gap-2.5 rounded-full py-1.5 pr-4 pl-1.5 ring-1 backdrop-blur-sm"
          >
            <BrandBadge size={28} />
            <span className="text-cream text-[13px] font-semibold">
              Homemade ice cakes &amp; custom cakes
            </span>
          </motion.div>

          <h1 className="font-display text-cream mt-6 text-[clamp(2.3rem,5.4vw,5.2rem)] leading-[1.02]">
            {["Ice cakes made", "just the way", "you love them."].map(
              (line, i) => (
                <span key={line} className="block overflow-hidden pb-[0.1em]">
                  <motion.span
                    className="block"
                    initial={reduce ? false : { y: "110%" }}
                    animate={{ y: "0%" }}
                    transition={{
                      duration: 1.1,
                      delay: 0.45 + i * 0.12,
                      ease: EASE,
                    }}
                  >
                    {line}
                  </motion.span>
                </span>
              ),
            )}
          </h1>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.95, ease: EASE }}
          >
            <p className="text-latte mt-6 max-w-[30rem] text-[17px] leading-relaxed md:text-[19px]">
              Butterscotch, blueberry and more, or a cake designed entirely
              around your celebration. Handbaked with love, freshly baked every
              day.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
              <OrderLink className={primaryCta}>Order your cake</OrderLink>
              <a
                href="#flavours"
                className="group text-cream inline-flex min-h-12 items-center gap-2 text-[15px] font-semibold"
              >
                <span className="border-cream/30 group-hover:border-butterscotch border-b-2 pb-0.5 transition-colors">
                  See our flavours
                </span>
              </a>
            </div>

            <div className="mt-10 hidden items-center gap-4 sm:flex">
              <div className="flex -space-x-3">
                {thumbs.map((t) => (
                  <span
                    key={t.src}
                    className="ring-ink relative size-11 overflow-hidden rounded-full ring-[3px]"
                  >
                    <Image
                      src={t.src}
                      alt=""
                      fill
                      sizes="44px"
                      className="object-cover"
                    />
                  </span>
                ))}
              </div>
              <p className="text-latte text-[14px] leading-snug">
                <strong className="text-cream font-semibold">
                  {cakes.length} signature ice-cake flavours
                </strong>
                <br />
                made fresh to order
              </p>
            </div>
          </motion.div>
        </motion.div>

        {/* The cake */}
        <motion.div
          style={{ y: imageY, scale: imageScale }}
          className="relative -mx-[18%] mt-2 w-[136%] will-change-transform sm:-mx-[12%] sm:w-[124%] lg:absolute lg:top-1/2 lg:right-[-8vw] lg:mx-0 lg:mt-0 lg:w-[76vw] lg:max-w-[1500px] lg:-translate-y-[46%]"
        >
          <motion.div
            initial={reduce ? false : { opacity: 0, scale: 1.06 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 2, delay: 0.1, ease: EASE }}
            className="relative aspect-[1679/937]"
            style={{
              maskImage: photoMask,
              WebkitMaskImage: photoMask,
              maskComposite: "intersect",
              WebkitMaskComposite: "source-in",
            }}
          >
            <Image
              src={img.heroDark.src}
              alt={img.heroDark.alt}
              fill
              priority
              sizes="(min-width: 1024px) 76vw, 136vw"
              className="object-cover"
            />
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.a
        href="#flavours"
        aria-label="Scroll to flavours"
        style={{ opacity: textOpacity }}
        className="text-latte absolute bottom-8 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 text-[12px] font-semibold tracking-[0.2em] lg:flex"
      >
        SCROLL
        <span className="bg-cream/15 relative block h-12 w-[2px] overflow-hidden rounded-full">
          <motion.span
            className="bg-butterscotch absolute inset-x-0 top-0 h-1/2 rounded-full"
            animate={reduce ? undefined : { y: ["-100%", "220%"] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          />
        </span>
      </motion.a>
    </section>
  );
}

/** Endless flavour ribbon under the hero. */
export function FlavourMarquee() {
  const reduce = useReducedMotion();
  const names = cakes.map((c) => c.name);
  const row = [...names, ...names];
  return (
    <div
      aria-hidden
      className="bg-ink border-cream/[0.06] relative overflow-hidden border-y py-6 md:py-8"
    >
      <motion.div
        className="flex w-max items-center gap-10 whitespace-nowrap md:gap-14"
        animate={reduce ? undefined : { x: ["0%", "-50%"] }}
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
      >
        {row.map((n, i) => (
          <span key={i} className="flex items-center gap-10 md:gap-14">
            <span className="font-display text-cream/85 text-[clamp(1.7rem,3.2vw,2.8rem)]">
              {n}
            </span>
            <svg
              viewBox="0 0 24 24"
              className="text-butterscotch size-5 md:size-6"
              fill="currentColor"
            >
              <path d="M12 2c.6 4.6 2.4 6.9 7 7.6v.8c-4.6.7-6.4 3-7 7.6h-.8c-.6-4.6-2.4-6.9-7-7.6v-.8c4.6-.7 6.4-3 7-7.6Z" />
            </svg>
          </span>
        ))}
      </motion.div>
      <div className="from-ink pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r to-transparent" />
      <div className="from-ink pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l to-transparent" />
    </div>
  );
}
