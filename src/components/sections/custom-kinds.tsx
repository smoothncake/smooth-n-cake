"use client";

import { motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  CakeSlice,
  Gem,
  Heart,
  PartyPopper,
  PenLine,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { customKinds, type CustomKind } from "@/data/custom-kinds";
import { SectionHeading } from "@/components/shared/section-heading";
import { OrderLink } from "@/components/shared/order-link";
import { cn } from "@/lib/utils";

const icons: Record<CustomKind["icon"], LucideIcon> = {
  cake: CakeSlice,
  gem: Gem,
  heart: Heart,
  sparkles: Sparkles,
  party: PartyPopper,
  pen: PenLine,
};

const tones: Record<CustomKind["tone"], string> = {
  blush: "bg-blush",
  peach: "bg-peach",
  lilac: "bg-lilac",
  sage: "bg-sage",
  butter: "bg-butter",
  sky: "bg-sky",
};

export function CustomKinds() {
  const reduce = useReducedMotion();
  return (
    <section
      id="custom-kinds"
      aria-labelledby="custom-kinds-title"
      className="px-5 py-20 md:px-10 md:py-28"
    >
      <div className="mx-auto max-w-[1180px]">
        <SectionHeading
          id="custom-kinds-title"
          title="Custom cakes we make"
          intro="Whatever you're celebrating, we'll design a cake around it. Pick one to start your order."
        />
        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {customKinds.map((k, i) => {
            const Icon = icons[k.icon];
            return (
              <motion.li
                key={k.title}
                initial={reduce ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10% 0px" }}
                transition={{
                  duration: 0.55,
                  delay: (i % 3) * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <OrderLink
                  details={{
                    occasion: k.occasion,
                    cakeName: "Customised cake",
                  }}
                  aria-label={`Order a ${k.title.toLowerCase()} cake`}
                  className={cn(
                    "group flex h-full flex-col rounded-[28px] p-7 shadow-[0_24px_44px_-32px_rgba(42,26,16,0.45)] transition-transform duration-500 hover:-translate-y-1.5",
                    tones[k.tone],
                  )}
                >
                  <span className="text-cocoa grid size-14 place-items-center rounded-full bg-white/85">
                    <Icon className="size-6" strokeWidth={1.6} />
                  </span>
                  <span className="font-display text-cocoa mt-6 text-[2rem] leading-tight">
                    {k.title}
                  </span>
                  <span className="mt-4 flex items-end justify-between gap-4">
                    <span className="text-cocoa-soft text-[15px] leading-relaxed">
                      {k.blurb}
                    </span>
                    <span className="text-cocoa grid size-11 shrink-0 place-items-center rounded-full bg-white shadow-[0_10px_20px_-10px_rgba(42,26,16,0.5)] transition-transform duration-300 group-hover:translate-x-1">
                      <ArrowRight className="size-[18px]" />
                    </span>
                  </span>
                </OrderLink>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
