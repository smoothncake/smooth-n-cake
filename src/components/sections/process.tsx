"use client";

import { useRef, useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
} from "motion/react";
import { processSteps } from "@/data/process";
import { StepIcon } from "@/components/shared/step-icons";
import { SectionHeading } from "@/components/shared/section-heading";
import { cn } from "@/lib/utils";

const LAST = processSteps.length - 1;

export function Process() {
  const railRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: railRef,
    offset: ["start 0.8", "end 0.6"],
  });
  const progress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    mass: 0.4,
  });
  const [reached, setReached] = useState(-1);
  useMotionValueEvent(scrollYProgress, "change", (v) =>
    setReached(Math.floor(v * LAST + 0.08)),
  );
  // Reduced motion: every step is lit and the rail is full, with no scroll-linked change.
  const lit = (i: number) => (reduce ? true : i <= reached);

  return (
    <section
      id="process"
      aria-labelledby="process-title"
      className="px-5 py-20 md:px-10 md:py-28"
    >
      <div className="mx-auto max-w-[1440px]">
        <SectionHeading
          id="process-title"
          title="From your idea to the first slice"
          intro="Ordering a custom cake is simple. Four easy steps, all on WhatsApp."
        />

        <div ref={railRef} className="relative mx-auto mt-16 max-w-[1240px]">
          {/* Rail: horizontal on desktop, vertical on mobile */}
          <div
            aria-hidden
            className="bg-cocoa/10 absolute top-[42px] right-[12.5%] left-[12.5%] hidden h-[3px] rounded-full lg:block"
          >
            <motion.div
              style={{ scaleX: reduce ? 1 : progress }}
              className="bg-butterscotch h-full origin-left rounded-full"
            />
          </div>
          <div
            aria-hidden
            className="bg-cocoa/10 absolute top-10 bottom-10 left-[41px] w-[3px] rounded-full lg:hidden"
          >
            <motion.div
              style={{ scaleY: reduce ? 1 : progress }}
              className="bg-butterscotch h-full w-full origin-top rounded-full"
            />
          </div>

          <ol className="relative grid gap-6 lg:grid-cols-4">
            {processSteps.map((step, i) => {
              const on = lit(i);
              return (
                <li
                  key={step.title}
                  className="flex items-start gap-5 lg:flex-col lg:items-center lg:gap-0"
                >
                  <motion.div
                    animate={{ scale: on ? 1 : 0.9 }}
                    transition={{ type: "spring", stiffness: 260, damping: 18 }}
                    className={cn(
                      "relative grid size-[86px] shrink-0 place-items-center rounded-[26px] ring-1 transition-colors duration-500",
                      on
                        ? "bg-butterscotch text-cocoa ring-butterscotch shadow-[0_18px_40px_-14px_rgba(234,165,60,0.7)] [--tile:var(--color-butterscotch)]"
                        : "text-caramel ring-cocoa/10 bg-white [--tile:#ffffff]",
                    )}
                  >
                    <StepIcon index={i} active={on} className="size-12" />
                  </motion.div>

                  <div
                    className={cn(
                      "flex-1 rounded-[26px] bg-white p-5 shadow-[0_24px_50px_-34px_rgba(42,26,16,0.4)] ring-1 transition-[box-shadow,background-color] duration-500 md:p-6 lg:mt-7 lg:w-full lg:text-center",
                      on ? "ring-butterscotch/60" : "ring-cocoa/[0.06]",
                    )}
                  >
                    <h3 className="font-display text-cocoa text-[1.75rem] leading-tight">
                      {step.title}
                    </h3>
                    <p className="text-cocoa-soft mt-2 text-[15px] leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
