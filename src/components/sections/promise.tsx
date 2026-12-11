"use client";

import { motion, useReducedMotion } from "motion/react";
import { Cake, CakeSlice, HeartHandshake, Truck } from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";
import { useSiteContent } from "@/lib/cms/store";

const promiseIcons = [Truck, Cake, HeartHandshake, CakeSlice];

/** Four honest bakery promises placed before the Order Guide. */
export function PromiseSection() {
  const { promise } = useSiteContent();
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
          title={promise.title}
          intro={promise.intro}
          tone="dark"
        />

        <div className="mt-14 grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
          {promise.items.map((item, i) => {
            const Icon = promiseIcons[i % promiseIcons.length];
            return (
            <motion.div
              key={`${i}-${item.title}`}
              initial={reduce ? false : { opacity: 0, y: 28, scale: 0.94 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-8% 0px" }}
              transition={{
                duration: 0.65,
                delay: i * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="text-center"
            >
              <span className="bg-roast-light text-butterscotch ring-cream/10 mx-auto grid size-18 place-items-center rounded-2xl ring-1">
                <Icon className="size-9" strokeWidth={1.5} />
              </span>
              <h3 className="text-cream mt-5 text-[14px] font-bold tracking-wider uppercase">
                {item.title}
              </h3>
              <p className="text-latte mx-auto mt-1.5 max-w-[14rem] text-[14px] leading-relaxed">
                {item.body}
              </p>
            </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
