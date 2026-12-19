"use client";

import { motion, useReducedMotion } from "motion/react";
import {
  HeartHandshake,
  Palette,
  ChefHat,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";
import { useSiteContent } from "@/lib/cms/store";

const icons: LucideIcon[] = [
  HeartHandshake,
  Palette,
  ChefHat,
  Sparkles,
];

export function Features() {
  const { features } = useSiteContent();
  const reduce = useReducedMotion();
  return (
    <section
      aria-labelledby="features-title"
      className="bg-ink relative rounded-t-[32px] px-5 py-14 md:rounded-t-[48px] md:px-10 md:py-16"
    >
      <SectionHeading id="features-title" title={features.title} tone="dark" />
      <div className="mx-auto mt-12 grid max-w-[1180px] grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-4">
        {features.items.map((f, i) => {
          const Icon = icons[i % icons.length];
          return (
          <motion.div
            key={`${i}-${f.title}`}
            initial={reduce ? false : { opacity: 0, y: 48, scale: 0.9 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.7,
              delay: i * 0.12,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="group text-center"
          >
            <span className="text-butterscotch ease-silk mx-auto grid size-16 place-items-center rounded-full transition-transform duration-500 group-hover:-translate-y-1 group-hover:rotate-[-8deg]">
              <Icon className="size-11" strokeWidth={1.4} />
            </span>
            <h3 className="font-display text-cream mt-4 text-[1.65rem] leading-tight font-semibold">
              {f.title}
            </h3>
            <p className="text-latte mx-auto mt-2 max-w-[15rem] text-[14px] leading-relaxed">
              {f.body}
            </p>
          </motion.div>
          );
        })}
      </div>
    </section>
  );
}
