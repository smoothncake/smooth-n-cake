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
import { OrderLink } from "@/components/shared/order-link";
import { heroCta } from "@/components/shared/buttons";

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

/**
 * Light hero on the owner's caramel hazelnut cake photo. On desktop the photo
 * fills the hero with the cake on the right; the copy is capped at 40vw so it
 * always stays in the empty left side of the photo and never covers the cake.
 */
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
    ["0%", reduce ? "0%" : "12%"],
  );
  const textY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -100]);
  const textOpacity = useTransform(
    scrollYProgress,
    [0, 0.6],
    [1, reduce ? 1 : 0],
  );

  return (
    <section
      ref={ref}
      id="top"
      className="bg-linen relative overflow-hidden lg:h-[100svh] lg:min-h-[640px]"
    >
      {/* Desktop: the photograph fills the hero, cake anchored right */}
      <motion.div
        style={{ y: imageY }}
        className="absolute inset-0 hidden will-change-transform lg:block"
      >
        <motion.div
          className="absolute inset-0"
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.4, ease: EASE }}
        >
          <Image
            src={img.heroCaramel.src}
            alt={img.heroCaramel.alt}
            fill
            priority
            sizes="100vw"
            className="object-cover object-right"
          />
        </motion.div>
      </motion.div>

      <div className="relative mx-auto flex max-w-[1320px] flex-col px-5 pt-32 md:px-10 lg:h-full lg:justify-center lg:pt-10">
        <motion.div
          style={isDesktop ? { y: textY, opacity: textOpacity } : undefined}
          className="relative z-10 max-w-[36rem] lg:max-w-[min(34rem,40vw)]"
        >
          <h1 className="font-hero text-cocoa text-[clamp(2.7rem,4.9vw,5rem)] leading-[1.04] tracking-[-0.01em]">
            {["Ice cakes made", "just the way", "you love them."].map(
              (line, i) => (
                <span key={line} className="block overflow-hidden pb-[0.12em]">
                  <motion.span
                    className={i === 2 ? "text-caramel-deep block" : "block"}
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
              <OrderLink className={heroCta}>Order your cake</OrderLink>
              <a
                href="#flavours"
                className="group text-cocoa inline-flex min-h-12 items-center gap-2 text-[15px] font-semibold"
              >
                <span className="border-cocoa/30 group-hover:border-caramel border-b-2 pb-0.5 transition-colors">
                  See our flavours
                </span>
              </a>
            </div>
          </motion.div>
        </motion.div>

        {/* Mobile and tablet: the whole cake sits below the text */}
        <div className="relative -mx-5 mt-6 h-[340px] sm:h-[420px] md:-mx-10 md:h-[460px] lg:hidden">
          <Image
            src={img.heroCaramel.src}
            alt={img.heroCaramel.alt}
            fill
            priority
            sizes="100vw"
            className="object-cover object-right"
          />
        </div>
      </div>

      {/* Wave into the light page */}
      <svg
        aria-hidden
        viewBox="0 0 1440 140"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 -bottom-px z-[5] h-[56px] w-full md:h-[90px] lg:h-[120px]"
      >
        <path
          d="M0 26c220-32 440-20 640 16s400 60 560 58 200-12 240-18v58H0Z"
          className="fill-caramel/20"
        />
        <path
          d="M0 46c220-36 440-24 640 14s400 64 560 62 200-14 240-20v38H0Z"
          className="fill-sugar"
        />
      </svg>
    </section>
  );
}
