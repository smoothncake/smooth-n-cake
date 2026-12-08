"use client";

import { motion, useReducedMotion } from "motion/react";
import {
  HeartHandshake,
  Palette,
  ChefHat,
  IceCreamCone,
  type LucideIcon,
} from "lucide-react";

const features: { icon: LucideIcon; title: string; body: string }[] = [
  {
    icon: HeartHandshake,
    title: "Handbaked with love",
    body: "Every cake is made by hand, never on a production line.",
  },
  {
    icon: Palette,
    title: "Customised to you",
    body: "Your flavour, your colours, your message, your design.",
  },
  {
    icon: ChefHat,
    title: "Freshly baked daily",
    body: "Baked fresh every day, so it tastes its best on yours.",
  },
  {
    icon: IceCreamCone,
    title: "Ice cake specialists",
    body: "Soft, creamy, chilled ice cakes in all your favourite flavours.",
  },
];

export function Features() {
  const reduce = useReducedMotion();
  return (
    <section
      aria-label="Why Smooth n' Cake"
      className="relative z-10 px-5 pt-4 md:px-10"
    >
      <div className="mx-auto grid max-w-[1180px] grid-cols-2 gap-x-6 gap-y-10 rounded-[32px] bg-white px-6 py-10 shadow-[0_30px_60px_-30px_rgba(59,32,22,0.35)] md:px-12 md:py-12 lg:grid-cols-4">
        {features.map((f, i) => (
          <motion.div
            key={f.title}
            initial={reduce ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{
              duration: 0.6,
              delay: i * 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="group text-center"
          >
            <span className="bg-custard text-caramel ease-silk mx-auto grid size-16 place-items-center rounded-full transition-transform duration-500 group-hover:-translate-y-1 group-hover:rotate-[-8deg]">
              <f.icon className="size-8" strokeWidth={1.5} />
            </span>
            <h3 className="font-display text-cocoa mt-4 text-[1.35rem] leading-tight">
              {f.title}
            </h3>
            <p className="text-cocoa-soft mx-auto mt-2 max-w-[15rem] text-[14px] leading-relaxed">
              {f.body}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
