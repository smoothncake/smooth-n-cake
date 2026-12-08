"use client";

import { useRef } from "react";
import Image from "next/image";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { img } from "@/data/images";
import { Smudge } from "@/components/shared/edges";
import { caramelCta } from "@/components/shared/buttons";
import { OrderLink } from "@/components/shared/order-link";

const promises = [
  {
    title: "Handbake with love",
    body: "Every cake is mixed, baked and decorated by hand.",
  },
  {
    title: "Customise it to your liking",
    body: "Flavours, colours, toppers and messages, all your call.",
  },
  {
    title: "Freshly baked every day",
    body: "Baked fresh, so it tastes its very best on your day.",
  },
];

export function Story() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const muralY = useTransform(
    scrollYProgress,
    [0, 1],
    reduce ? ["0%", "0%"] : ["-8%", "8%"],
  );
  const frameRotate = useTransform(
    scrollYProgress,
    [0, 1],
    reduce ? [0, 0] : [-4, 3],
  );
  const blobY = useTransform(
    scrollYProgress,
    [0, 1],
    reduce ? [0, 0] : [80, -80],
  );

  return (
    <section
      ref={ref}
      id="story"
      aria-labelledby="story-title"
      className="bg-cream relative overflow-hidden pt-20 pb-28 md:pt-28 md:pb-36"
    >
      <Smudge
        color="rgba(232,163,58,0.16)"
        className="top-10 -right-40 size-[560px]"
      />

      <div className="mx-auto grid max-w-[1320px] items-center gap-16 px-5 md:px-10 lg:grid-cols-2 lg:gap-20">
        <div className="relative mx-auto w-full max-w-[560px]">
          <motion.div
            aria-hidden
            style={{ y: blobY }}
            className="bg-custard absolute -top-10 -left-10 size-56 rounded-full md:size-72"
          />
          <motion.div
            aria-hidden
            style={{ y: blobY }}
            className="bg-honey absolute -right-6 -bottom-8 size-40 rounded-full md:size-52"
          />
          <motion.div
            style={{ rotate: frameRotate }}
            className="relative rounded-t-[999px] rounded-b-[40px] bg-white p-3 shadow-[0_40px_80px_-40px_rgba(59,32,22,0.5)]"
          >
            <div className="relative aspect-square overflow-hidden rounded-t-[999px] rounded-b-[30px]">
              <motion.div
                style={{ y: muralY }}
                className="absolute inset-x-0 -inset-y-[9%]"
              >
                <Image
                  src={img.mural.src}
                  alt={img.mural.alt}
                  fill
                  sizes="(min-width: 1024px) 540px, 92vw"
                  className="object-cover"
                />
              </motion.div>
            </div>
          </motion.div>
        </div>

        <div>
          <p className="font-script text-caramel text-[32px] leading-none md:text-[38px]">
            Our story
          </p>
          <h2
            id="story-title"
            className="font-display text-cocoa mt-2 text-[clamp(2.2rem,4.4vw,3.6rem)] leading-[1.05]"
          >
            A little bakery with a lot of love in every layer
          </h2>
          <p className="text-cocoa-soft mt-5 max-w-[34rem] text-[17px] leading-relaxed">
            Smooth n&rsquo; Cake is all about soft, creamy ice cakes and cakes
            made exactly your way. The words on our wall are the promise behind
            every order.
          </p>
          <ul className="mt-10 space-y-4">
            {promises.map((p, i) => (
              <motion.li
                key={p.title}
                initial={reduce ? false : { opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-10% 0px" }}
                transition={{
                  duration: 0.6,
                  delay: i * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="flex items-start gap-5 rounded-[22px] bg-white p-5 shadow-[0_18px_40px_-30px_rgba(59,32,22,0.5)]"
              >
                <span className="bg-custard text-caramel grid size-12 shrink-0 place-items-center rounded-full">
                  <svg
                    viewBox="0 0 24 24"
                    className="size-6"
                    fill="currentColor"
                    aria-hidden
                  >
                    <path d="M12 21s-7.5-4.6-9.5-9.3C1 8 3.4 4.5 7 4.5c2 0 3.6 1.1 5 2.8 1.4-1.7 3-2.8 5-2.8 3.6 0 6 3.5 4.5 7.2C19.5 16.4 12 21 12 21Z" />
                  </svg>
                </span>
                <span>
                  <span className="font-display text-cocoa block text-[1.35rem] leading-tight">
                    {p.title}
                  </span>
                  <span className="text-cocoa-soft mt-1 block text-[15px] leading-relaxed">
                    {p.body}
                  </span>
                </span>
              </motion.li>
            ))}
          </ul>
          <OrderLink className={`${caramelCta} mt-10`}>
            Start your order
          </OrderLink>
        </div>
      </div>
    </section>
  );
}
