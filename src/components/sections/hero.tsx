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
import { caramelCta } from "@/components/shared/buttons";
import { Smudge } from "@/components/shared/edges";

const EASE = [0.22, 1, 0.36, 1] as const;
const thumbs = cakes.slice(0, 4).map((c) => c.image);

const photoMask =
  "linear-gradient(90deg, transparent 0%, #000 24%, #000 75%, transparent 96%), linear-gradient(180deg, transparent 0%, #000 7%, #000 88%, transparent 100%)";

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
    ["0%", reduce ? "0%" : "16%"],
  );
  const imageScale = useTransform(
    scrollYProgress,
    [0, 1],
    [1, reduce ? 1 : 1.08],
  );
  const glowY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 120]);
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
      className="relative overflow-hidden lg:h-[100svh] lg:min-h-[720px]"
      style={{
        background:
          "radial-gradient(ellipse 60% 65% at 70% 50%, #f7efe6 0%, #fbf4ea 45%, var(--color-cream) 78%)",
      }}
    >
      {/* Soft smudge layers: butterscotch glow, honey haze, caramel warmth */}
      <motion.div aria-hidden style={{ y: glowY }} className="absolute inset-0">
        <Smudge
          color="rgba(232,163,58,0.30)"
          className="top-[38%] right-[8%] size-[min(70vw,760px)]"
        />
        <Smudge
          color="rgba(242,208,155,0.55)"
          className="-top-40 -left-40 size-[620px]"
        />
        <Smudge
          color="rgba(166,90,18,0.10)"
          className="-top-24 -right-32 size-[560px]"
        />
        <Smudge
          color="rgba(249,228,194,0.9)"
          className="-bottom-56 left-[18%] size-[700px]"
        />
      </motion.div>

      <div className="relative mx-auto flex max-w-[1320px] flex-col px-5 pt-28 md:px-10 lg:h-full lg:justify-center lg:pt-16">
        <motion.div
          style={isDesktop ? { y: textY, opacity: textOpacity } : undefined}
          className="relative z-10 max-w-[36rem] lg:max-w-[32rem] xl:max-w-[38rem]"
        >
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: EASE }}
            className="border-caramel/15 inline-flex items-center gap-2.5 rounded-full border bg-white/70 py-1.5 pr-4 pl-1.5 backdrop-blur-sm"
          >
            <BrandBadge size={28} />
            <span className="text-cocoa text-[13px] font-semibold">
              Homemade ice cakes &amp; custom cakes
            </span>
          </motion.div>

          <h1 className="font-display text-cocoa mt-6 text-[clamp(2.9rem,5.6vw,5.4rem)] leading-[0.98] tracking-[-0.015em]">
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
            <p className="text-cocoa-soft mt-6 max-w-[30rem] text-[17px] leading-relaxed md:text-[19px]">
              Butterscotch, blueberry, black forest and more, or a cake designed
              entirely around your celebration. Handbaked with love, freshly
              baked every day.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
              <OrderLink className={caramelCta}>Order your cake</OrderLink>
              <a
                href="#flavours"
                className="group text-cocoa inline-flex min-h-12 items-center gap-2 text-[15px] font-semibold"
              >
                <span className="border-cocoa/30 group-hover:border-caramel border-b-2 pb-0.5 transition-colors">
                  See our flavours
                </span>
              </a>
            </div>

            <div className="mt-10 hidden items-center gap-4 sm:flex">
              <div className="flex -space-x-3">
                {thumbs.map((t) => (
                  <span
                    key={t.src}
                    className="ring-cream relative size-11 overflow-hidden rounded-full ring-[3px]"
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
              <p className="text-cocoa-soft text-[14px] leading-snug">
                <strong className="text-cocoa font-semibold">
                  {cakes.length} signature ice-cake flavours
                </strong>
                <br />
                made fresh to order
              </p>
            </div>
          </motion.div>
        </motion.div>

        {/* The cake: edges dissolved into the page with a soft mask */}
        <motion.div
          style={{ y: imageY, scale: imageScale }}
          className="relative -mx-[18%] mt-2 w-[136%] will-change-transform sm:-mx-[12%] sm:w-[124%] lg:absolute lg:top-1/2 lg:right-[-9vw] lg:mx-0 lg:mt-0 lg:w-[78vw] lg:max-w-[1500px] lg:-translate-y-[46%]"
        >
          <motion.div
            initial={reduce ? false : { opacity: 0, scale: 1.06, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1.8, delay: 0.15, ease: EASE }}
            className="relative aspect-[1679/937]"
            style={{
              maskImage: photoMask,
              WebkitMaskImage: photoMask,
              maskComposite: "intersect",
              WebkitMaskComposite: "source-in",
            }}
          >
            <Image
              src={img.hero.src}
              alt={img.hero.alt}
              fill
              priority
              sizes="(min-width: 1024px) 78vw, 136vw"
              className="object-cover [filter:brightness(1.045)_sepia(0.1)_saturate(1.08)]"
            />
          </motion.div>
        </motion.div>
      </div>

      {/* Melt into the page below */}
      <div
        aria-hidden
        className="to-cream pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent md:h-40"
      />

      {/* Scroll cue */}
      <motion.a
        href="#flavours"
        aria-label="Scroll to flavours"
        style={{ opacity: textOpacity }}
        className="text-cocoa/60 absolute bottom-8 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 text-[12px] font-semibold tracking-[0.2em] lg:flex"
      >
        SCROLL
        <span className="bg-cocoa/15 relative block h-12 w-[2px] overflow-hidden rounded-full">
          <motion.span
            className="bg-caramel absolute inset-x-0 top-0 h-1/2 rounded-full"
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
    <div aria-hidden className="bg-cream relative overflow-hidden py-6 md:py-8">
      <motion.div
        className="flex w-max items-center gap-10 whitespace-nowrap md:gap-14"
        animate={reduce ? undefined : { x: ["0%", "-50%"] }}
        transition={{ duration: 38, repeat: Infinity, ease: "linear" }}
      >
        {row.map((n, i) => (
          <span key={i} className="flex items-center gap-10 md:gap-14">
            <span className="font-display text-cocoa/85 text-[clamp(1.8rem,3.4vw,3rem)]">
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
      <div className="from-cream pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r to-transparent" />
      <div className="from-cream pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l to-transparent" />
    </div>
  );
}
