"use client";

import { useRef } from "react";
import Image from "next/image";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { primaryCta, secondaryCta } from "@/components/shared/buttons";

const EASE = [0.22, 1, 0.36, 1] as const;
const lines = ["A little sweetness,", "made with love."];

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const imageY = useTransform(
    scrollYProgress,
    [0, 1],
    ["0%", reduce ? "0%" : "18%"],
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
      className="bg-ivory relative flex flex-col overflow-hidden md:block md:h-[100svh] md:min-h-[640px]"
    >
      {/* Photograph */}
      <motion.div
        style={{ y: imageY, scale: imageScale }}
        className="relative order-2 aspect-[4/3] w-full will-change-transform md:absolute md:inset-0 md:aspect-auto"
      >
        <motion.div
          className="absolute inset-0"
          initial={reduce ? false : { opacity: 0, scale: 1.06 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.6, ease: EASE }}
        >
          <Image
            src="/images/hero/blueberry-vanilla-cake-hero.png"
            alt="A vanilla layer cake with piped cream and fresh blueberries, a slice cut away to show blueberry compote between the layers"
            fill
            priority
            sizes="100vw"
            className="object-cover object-[72%_50%] md:object-[center_60%]"
          />
        </motion.div>
      </motion.div>

      {/* Copy */}
      <motion.div
        style={{ y: textY, opacity: textOpacity }}
        className="relative z-10 order-1 mx-auto flex w-full max-w-[1320px] flex-col px-5 pt-32 pb-12 md:h-full md:justify-center md:px-10 md:pt-0 md:pb-0"
      >
        <div className="max-w-[34rem]">
          <h1 className="font-display text-espresso text-[clamp(2.9rem,6.4vw,5.6rem)] leading-[0.98] font-light tracking-[-0.025em]">
            {lines.map((line, i) => (
              <span key={line} className="block overflow-hidden pb-[0.08em]">
                <motion.span
                  className="block"
                  initial={reduce ? false : { y: "105%" }}
                  animate={{ y: "0%" }}
                  transition={{
                    duration: 1.1,
                    delay: 0.25 + i * 0.12,
                    ease: EASE,
                  }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.7, ease: EASE }}
          >
            <p className="text-cocoa mt-7 max-w-[26rem] text-[17px] leading-relaxed md:text-lg">
              Homemade custom cakes for birthdays, weddings and everything worth
              celebrating — designed with you, baked by hand.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
              <a href="#enquire" className={primaryCta}>
                Design your cake
              </a>
              <a href="#occasions" className={secondaryCta}>
                Browse occasions
              </a>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        aria-hidden
        style={{ opacity: textOpacity }}
        className="text-cocoa absolute bottom-8 left-10 z-10 hidden items-center gap-3 text-[13px] md:flex"
      >
        <span className="bg-espresso/15 relative block h-10 w-px overflow-hidden">
          <motion.span
            className="bg-champagne absolute inset-x-0 top-0 h-1/2"
            animate={reduce ? undefined : { y: ["-100%", "200%"] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          />
        </span>
        Scroll
      </motion.div>
    </section>
  );
}
