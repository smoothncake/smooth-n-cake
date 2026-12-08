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
import { primaryCta } from "@/components/shared/buttons";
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
  const cardY = useTransform(
    scrollYProgress,
    [0, 1],
    reduce ? [0, 0] : [50, -50],
  );
  const cardRotate = useTransform(
    scrollYProgress,
    [0, 1],
    reduce ? [0, 0] : [-3, 2],
  );

  return (
    <section
      ref={ref}
      id="story"
      aria-labelledby="story-title"
      className="overflow-x-clip px-5 py-20 md:px-10 md:py-28"
    >
      <div className="mx-auto grid max-w-[1320px] items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <motion.div
          style={{ y: cardY, rotate: cardRotate }}
          className="relative mx-auto w-full max-w-[540px]"
        >
          <div className="rounded-[32px] bg-white p-2.5 shadow-[0_50px_90px_-44px_rgba(42,26,16,0.55)] md:rounded-[40px] md:p-3">
            <div className="relative aspect-square overflow-hidden rounded-[24px] md:rounded-[30px]">
              <Image
                src={img.mural.src}
                alt={img.mural.alt}
                fill
                sizes="(min-width: 1024px) 520px, 90vw"
                className="object-cover"
              />
            </div>
          </div>
          <div className="bg-ink ring-cream/10 absolute -bottom-6 left-6 flex items-center gap-3 rounded-full py-2 pr-5 pl-2 shadow-[0_20px_40px_-20px_rgba(0,0,0,0.9)] ring-1 md:left-10">
            <span className="bg-butterscotch text-ink grid size-10 place-items-center rounded-full">
              <svg
                viewBox="0 0 24 24"
                className="size-5"
                fill="currentColor"
                aria-hidden
              >
                <path d="M12 21s-7.5-4.6-9.5-9.3C1 8 3.4 4.5 7 4.5c2 0 3.6 1.1 5 2.8 1.4-1.7 3-2.8 5-2.8 3.6 0 6 3.5 4.5 7.2C19.5 16.4 12 21 12 21Z" />
              </svg>
            </span>
            <span className="text-cream text-[14px] font-semibold">
              Handbaked with love
            </span>
          </div>
        </motion.div>

        <div>
          <h2
            id="story-title"
            className="font-display text-cocoa text-[clamp(2.5rem,5vw,4.2rem)] leading-[1.05]"
          >
            A little bakery with a lot of love in every layer
          </h2>
          <p className="text-cocoa-soft mt-5 max-w-[34rem] text-[17px] leading-relaxed">
            Smooth n&rsquo; Cake is all about soft, creamy ice cakes and cakes
            made exactly your way. The words on our wall are the promise behind
            every order.
          </p>
          <ul className="mt-10 space-y-3">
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
                className="flex items-start gap-5 rounded-[24px] bg-white p-5 shadow-[0_24px_50px_-34px_rgba(42,26,16,0.4)]"
              >
                <span className="bg-vanilla text-caramel grid size-12 shrink-0 place-items-center rounded-2xl">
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
                  <span className="font-display text-cocoa block text-[1.6rem] leading-tight">
                    {p.title}
                  </span>
                  <span className="text-cocoa-soft mt-1 block text-[15px] leading-relaxed">
                    {p.body}
                  </span>
                </span>
              </motion.li>
            ))}
          </ul>
          <OrderLink className={`${primaryCta} mt-10`}>
            Start your order
          </OrderLink>
        </div>
      </div>
    </section>
  );
}
