"use client";

import { motion, useReducedMotion } from "motion/react";
import { Cake, CakeSlice, HeartHandshake, Truck } from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";

const promises = [
  {
    icon: Truck,
    title: "ON-TIME DELIVERY",
    body: "Because no one likes late surprises.",
  },
  {
    icon: Cake,
    title: "CUSTOM DESIGNS",
    body: "Wishes come in all shapes and sizes.",
  },
  {
    icon: HeartHandshake,
    title: "HANDBAKED WITH LOVE",
    body: "You can close your eyes and trust us.",
  },
  {
    icon: CakeSlice,
    title: "BAKED FRESH",
    body: "Spreading smiles, one slice at a time.",
  },
];

/** Four honest bakery promises placed before the Order Guide. */
export function PromiseSection() {
  const reduce = useReducedMotion();

  return (
    <section
      id="promise"
      aria-labelledby="promise-title"
      className="bg-cocoa text-cream px-5 py-20 md:px-10 md:py-24"
    >
      <div className="mx-auto max-w-[1180px]">
        <SectionHeading
          id="promise-title"
          title="Our Promise"
          intro="There's no secret spell—only honest, hard work!"
          tone="dark"
        />

        <div className="mt-14 grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
          {promises.map((item, i) => (
            <motion.div
              key={item.title}
              initial={reduce ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{
                duration: 0.55,
                delay: i * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="text-center"
            >
              <span className="bg-roast-light text-butterscotch ring-cream/10 mx-auto grid size-18 place-items-center rounded-2xl ring-1">
                <item.icon className="size-9" strokeWidth={1.5} />
              </span>
              <h3 className="text-cream mt-5 text-[14px] font-bold tracking-wider uppercase">
                {item.title}
              </h3>
              <p className="text-latte mx-auto mt-1.5 max-w-[14rem] text-[14px] leading-relaxed">
                {item.body}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
