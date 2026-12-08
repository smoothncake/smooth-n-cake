"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { processSteps } from "@/data/process";
import { ProcessIcon } from "@/components/shared/process-icons";
import { SectionHeading } from "@/components/shared/section-heading";
import { Smudge, blend } from "@/components/shared/edges";

export function Process() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.85", "center 0.5"],
  });
  const dash = useTransform(scrollYProgress, [0, 1], [reduce ? 1 : 0, 1]);

  return (
    <section
      id="process"
      aria-labelledby="process-title"
      className="relative overflow-hidden pt-24 pb-12 md:pt-32 md:pb-16"
      style={{ background: blend.creamCustard }}
    >
      <Smudge
        color="rgba(166,90,18,0.08)"
        className="bottom-0 -left-40 size-[600px]"
      />

      <div className="mx-auto max-w-[1240px] px-5 md:px-10">
        <SectionHeading
          id="process-title"
          kicker="How it works"
          title="From your idea to the first slice"
          intro="Ordering a custom cake is simple. Four easy steps, all on WhatsApp."
        />

        <div ref={ref} className="relative mt-16 md:mt-20">
          {/* connecting dashed line (desktop) */}
          <svg
            aria-hidden
            viewBox="0 0 1000 60"
            preserveAspectRatio="none"
            className="absolute top-[34px] left-[12.5%] hidden h-[60px] w-[75%] lg:block"
          >
            <motion.path
              d="M0,30 C120,-5 210,65 333,30 S546,-5 666,30 880,65 1000,30"
              fill="none"
              stroke="var(--color-caramel)"
              strokeOpacity={0.35}
              strokeWidth={2}
              strokeDasharray="2 10"
              strokeLinecap="round"
              style={{ pathLength: dash }}
            />
          </svg>

          <ol className="relative grid gap-14 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {processSteps.map((step, i) => (
              <motion.li
                key={step.title}
                initial={reduce ? false : { opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10% 0px" }}
                transition={{
                  duration: 0.7,
                  delay: i * 0.12,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group relative text-center"
              >
                <div className="bg-cream text-caramel ease-silk relative mx-auto grid size-[128px] place-items-center rounded-full shadow-[0_20px_40px_-26px_rgba(166,90,18,0.6)] transition-transform duration-500 group-hover:-translate-y-1.5">
                  <ProcessIcon index={i} className="size-[72px]" />
                  <span className="bg-caramel text-cream absolute -top-1 -right-1 grid size-9 place-items-center rounded-full text-[14px] font-extrabold">
                    {i + 1}
                  </span>
                </div>
                <h3 className="text-cocoa mt-7 text-[15px] font-extrabold tracking-[0.14em] uppercase">
                  {step.title}
                </h3>
                <p className="text-cocoa-soft mx-auto mt-3 max-w-[16rem] text-[15px] leading-relaxed">
                  {step.description}
                </p>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
