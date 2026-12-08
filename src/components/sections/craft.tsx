"use client";

import { useRef } from "react";
import Image from "next/image";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { BrandBadge } from "@/components/shared/brand-badge";

const promises = [
  {
    title: "Baked to order",
    body: "Nothing waits on a shelf. Your cake is made for your date.",
  },
  {
    title: "Flavours chosen with you",
    body: "Sponge, filling and finish, agreed before we begin.",
  },
  {
    title: "Finished by hand",
    body: "Every swirl, berry and line of piping is placed by us.",
  },
];

export function Craft() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const imgY = useTransform(
    scrollYProgress,
    [0, 1],
    reduce ? ["0%", "0%"] : ["-12%", "12%"],
  );
  const frameY = useTransform(
    scrollYProgress,
    [0, 1],
    reduce ? [0, 0] : [60, -60],
  );
  const badgeRotate = useTransform(
    scrollYProgress,
    [0, 1],
    reduce ? [0, 0] : [-25, 25],
  );

  return (
    <section
      ref={ref}
      id="craft"
      aria-labelledby="craft-title"
      className="bg-ivory overflow-hidden px-5 pt-28 pb-24 md:px-10 md:pt-44 md:pb-32"
    >
      <div className="mx-auto grid max-w-[1320px] items-center gap-16 md:grid-cols-12 md:gap-10">
        <motion.div
          style={{ y: frameY }}
          className="relative md:col-span-6 md:col-start-1"
        >
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2px]">
            <motion.div
              style={{ y: imgY }}
              className="absolute inset-x-0 -inset-y-[14%]"
            >
              <Image
                src="/images/hero/blueberry-vanilla-cake-hero.png"
                alt="Close-up of the cut layers: vanilla sponge, whipped cream and blueberry compote"
                fill
                sizes="(min-width: 768px) 75vw, 150vw"
                className="scale-[1.3] object-cover object-[70%_50%]"
              />
            </motion.div>
          </div>
          <motion.div
            style={{ rotate: badgeRotate }}
            className="absolute -right-4 -bottom-10 md:-right-12"
          >
            <BrandBadge size={128} className="ring-ivory ring-8" />
          </motion.div>
        </motion.div>

        <div className="md:col-span-5 md:col-start-8">
          <h2
            id="craft-title"
            className="font-display text-espresso text-[clamp(2.3rem,4.6vw,4rem)] leading-[1.02] font-light tracking-[-0.02em]"
          >
            Homemade, never mass-made
          </h2>
          <p className="text-cocoa mt-6 max-w-[30rem] text-[17px] leading-relaxed">
            Smooth n&rsquo; Cake is a home kitchen with a patient approach: time
            spent on the details most people never notice — until they taste
            them.
          </p>
          <dl className="divide-rose border-rose mt-12 divide-y border-y">
            {promises.map((p) => (
              <div
                key={p.title}
                className="grid gap-1 py-5 sm:grid-cols-[13rem_1fr] sm:gap-6"
              >
                <dt className="font-display text-espresso text-xl">
                  {p.title}
                </dt>
                <dd className="text-cocoa text-[15px] leading-relaxed">
                  {p.body}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
