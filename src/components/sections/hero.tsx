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
import { OrderLink } from "@/components/shared/order-link";
import { primaryCta } from "@/components/shared/buttons";

const EASE = [0.22, 1, 0.36, 1] as const;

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
      className="bg-linen relative overflow-hidden lg:h-[100svh] lg:min-h-[680px]"
    >
      {/* Desktop: the photograph fills the hero, cake on the right */}
      <motion.div
        style={{ y: imageY, scale: imageScale }}
        className="absolute inset-0 hidden will-change-transform lg:block"
      >
        <motion.div
          className="absolute inset-0"
          initial={reduce ? false : { opacity: 0, scale: 1.06 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 2, ease: EASE }}
        >
          <Image
            src={img.blueberry.src}
            alt={img.blueberry.alt}
            fill
            priority
            sizes="100vw"
            className="object-cover object-[80%_50%]"
          />
        </motion.div>
      </motion.div>

      <div className="relative mx-auto flex max-w-[1320px] flex-col px-5 pt-32 md:px-10 lg:h-full lg:justify-center lg:pt-16">
        <motion.div
          style={isDesktop ? { y: textY, opacity: textOpacity } : undefined}
          className="relative z-10 max-w-[36rem] lg:max-w-[30rem] xl:max-w-[38rem]"
        >
          <h1 className="font-hero text-cocoa text-[clamp(2.7rem,5.2vw,5.4rem)] leading-[1.04] tracking-[-0.01em]">
            {["Ice cakes made", "just the way", "you love them."].map(
              (line, i) => (
                <span key={line} className="block overflow-hidden pb-[0.12em]">
                  <motion.span
                    className={i === 2 ? "text-blueberry block" : "block"}
                    initial={reduce ? false : { y: "110%" }}
                    animate={{ y: "0%" }}
                    transition={{
                      duration: 1.1,
                      delay: 0.3 + i * 0.12,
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
            transition={{ duration: 0.9, delay: 0.8, ease: EASE }}
          >
            <p className="text-cocoa-soft mt-6 max-w-[30rem] text-[17px] leading-relaxed md:text-[19px]">
              Butterscotch, blueberry and more, or a cake designed entirely
              around your celebration. Handbaked with love, freshly baked every
              day.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
              <OrderLink className={primaryCta}>Order your cake</OrderLink>
              <a
                href="#flavours"
                className="group text-cocoa inline-flex min-h-12 items-center gap-2 text-[15px] font-semibold"
              >
                <span className="border-cocoa/30 group-hover:border-blueberry border-b-2 pb-0.5 transition-colors">
                  See our flavours
                </span>
              </a>
            </div>
          </motion.div>
        </motion.div>

        {/* Mobile and tablet: the cake sits below the text */}
        <div className="relative -mx-5 mt-4 h-[300px] sm:h-[400px] md:-mx-10 md:h-[440px] lg:hidden">
          <Image
            src={img.blueberry.src}
            alt={img.blueberry.alt}
            fill
            priority
            sizes="100vw"
            className="object-cover object-right"
          />
        </div>
      </div>

      {/* Scroll cue */}
      <motion.a
        href="#flavours"
        aria-label="Scroll to flavours"
        style={{ opacity: textOpacity }}
        className="text-cocoa-soft absolute bottom-28 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 text-[12px] font-semibold tracking-[0.2em] lg:flex"
      >
        SCROLL
        <span className="bg-cocoa/15 relative block h-12 w-[2px] overflow-hidden rounded-full">
          <motion.span
            className="bg-blueberry absolute inset-x-0 top-0 h-1/2 rounded-full"
            animate={reduce ? undefined : { y: ["-100%", "220%"] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          />
        </span>
      </motion.a>
      {/* Wave into the light page */}
      <svg
        aria-hidden
        viewBox="0 0 1440 140"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 -bottom-px z-[5] h-[56px] w-full md:h-[90px] lg:h-[120px]"
      >
        <path
          d="M0 26c220-32 440-20 640 16s400 60 560 58 200-12 240-18v58H0Z"
          className="fill-blueberry/20"
        />
        <path
          d="M0 46c220-36 440-24 640 14s400 64 560 62 200-14 240-20v38H0Z"
          className="fill-sugar"
        />
      </svg>
    </section>
  );
}

/** Endless flavour ribbon under the hero. */
export function FlavourMarquee() {
  const reduce = useReducedMotion();
  const names = cakes.map((c) => c.name);
  const row = [...names, ...names];
  return (
    <div aria-hidden className="relative overflow-hidden py-8 md:py-10">
      <motion.div
        className="flex w-max items-center gap-10 whitespace-nowrap md:gap-14"
        animate={reduce ? undefined : { x: ["0%", "-50%"] }}
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
      >
        {row.map((n, i) => (
          <span key={i} className="flex items-center gap-10 md:gap-14">
            <span className="font-display text-cocoa/85 text-[clamp(2rem,3.6vw,3.2rem)]">
              {n}
            </span>
            <svg
              viewBox="0 0 24 24"
              className="text-caramel size-5 md:size-6"
              fill="currentColor"
            >
              <path d="M12 2c.6 4.6 2.4 6.9 7 7.6v.8c-4.6.7-6.4 3-7 7.6h-.8c-.6-4.6-2.4-6.9-7-7.6v-.8c4.6-.7 6.4-3 7-7.6Z" />
            </svg>
          </span>
        ))}
      </motion.div>
      <div className="from-sugar pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r to-transparent" />
      <div className="from-sugar pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l to-transparent" />
    </div>
  );
}
