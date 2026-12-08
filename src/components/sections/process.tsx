"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import { processSteps } from "@/data/process";

export function Process() {
  const listRef = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ["start 0.7", "end 0.6"],
  });
  const scaleY = useSpring(scrollYProgress, { stiffness: 90, damping: 28 });

  return (
    <section
      id="process"
      aria-labelledby="process-title"
      className="bg-blush px-5 py-28 md:px-10 md:py-40"
    >
      <div className="mx-auto grid max-w-[1320px] gap-16 md:grid-cols-[5fr_7fr] md:gap-24">
        <div className="md:sticky md:top-32 md:self-start">
          <h2
            id="process-title"
            className="font-display text-espresso text-[clamp(2.3rem,4.6vw,4rem)] leading-[1.02] font-light tracking-[-0.02em]"
          >
            From your idea to the first slice
          </h2>
          <p className="text-cocoa mt-6 max-w-[24rem] text-[17px] leading-relaxed">
            No forms to wrestle with and no catalogue codes. Just a conversation
            and a cake made for you.
          </p>
        </div>

        <ol
          ref={listRef}
          className="relative space-y-16 pl-14 md:space-y-24 md:pl-20"
        >
          <span
            aria-hidden
            className="bg-espresso/15 absolute top-2 bottom-2 left-[11px] w-px md:left-[15px]"
          />
          <motion.span
            aria-hidden
            style={{ scaleY: reduce ? 1 : scaleY }}
            className="bg-champagne absolute top-2 bottom-2 left-[11px] w-px origin-top md:left-[15px]"
          />
          {processSteps.map((step, i) => (
            <motion.li
              key={step.title}
              className="relative"
              initial={reduce ? false : { opacity: 0.3 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: "0px 0px -45% 0px" }}
              transition={{ duration: 0.6 }}
            >
              <span
                aria-hidden
                className="border-champagne bg-blush absolute top-1.5 -left-14 grid size-6 place-items-center rounded-full border md:-left-20 md:size-8"
              >
                <span className="bg-champagne size-1.5 rounded-full md:size-2" />
              </span>
              <span className="font-display text-champagne-deep block text-[15px] italic">
                Step {i + 1}
              </span>
              <h3 className="font-display text-espresso mt-2 text-[clamp(1.7rem,2.6vw,2.4rem)] leading-tight font-light">
                {step.title}
              </h3>
              <p className="text-cocoa mt-3 max-w-[34rem] text-[17px] leading-relaxed">
                {step.description}
              </p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
