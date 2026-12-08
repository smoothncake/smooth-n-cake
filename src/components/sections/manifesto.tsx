"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";

const text =
  "Every cake starts as a conversation — about the person, the day, and the flavour they’ll remember. Then we bake it by hand, at home, and finish every detail ourselves.";

function Word({
  word,
  range,
  progress,
}: {
  word: string;
  range: [number, number];
  progress: MotionValue<number>;
}) {
  const opacity = useTransform(progress, range, [0.14, 1]);
  return (
    <motion.span style={{ opacity }} className="inline-block">
      {word}&nbsp;
    </motion.span>
  );
}

export function Manifesto() {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.85", "end 0.45"],
  });
  const words = text.split(" ");

  return (
    <section
      aria-label="Our approach"
      className="bg-ivory px-5 pt-28 pb-12 md:px-10 md:pt-44 md:pb-16"
    >
      <div className="mx-auto max-w-[1100px]">
        <p
          ref={ref}
          className="font-display text-espresso text-[clamp(1.75rem,3.8vw,3.4rem)] leading-[1.18] font-light tracking-[-0.015em]"
        >
          {reduce
            ? text
            : words.map((w, i) => (
                <Word
                  key={i}
                  word={w}
                  progress={scrollYProgress}
                  range={[i / words.length, (i + 1) / words.length]}
                />
              ))}
        </p>
      </div>
    </section>
  );
}
