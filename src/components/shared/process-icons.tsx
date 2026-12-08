"use client";

import { motion, useReducedMotion } from "motion/react";

/** Line-art step icons that draw themselves when scrolled into view. */
const paths: string[][] = [
  // Share your idea: speech bubble with a heart
  [
    "M14 22h52a8 8 0 0 1 8 8v26a8 8 0 0 1-8 8H38l-14 12V64h-10a8 8 0 0 1-8-8V30a8 8 0 0 1 8-8Z",
    "M40 54c-8-6-12-10-12-14.5a5.5 5.5 0 0 1 12-2 5.5 5.5 0 0 1 12 2C52 44 48 48 40 54Z",
  ],
  // Customise: piping bag with a swirl
  [
    "M22 14l36 22-28 28Z",
    "M58 36c6 4 8 10 4 14",
    "M30 64c-4 6-2 12 4 14 7 2 12-3 10-8",
    "M18 20l-6-6",
  ],
  // Handbaked: chef hat
  [
    "M24 50c-8 0-13-6-13-13a12 12 0 0 1 16-11 14 14 0 0 1 26 0 12 12 0 0 1 16 11c0 7-5 13-13 13",
    "M26 50v18h28V50",
    "M26 60h28",
  ],
  // Celebrate: tiered cake with candle
  [
    "M18 70h44",
    "M22 70V50h36v20",
    "M28 50V36h24v14",
    "M40 36V26",
    "M40 18c3 3 3 6 0 8-3-2-3-5 0-8Z",
    "M22 58c4 3 8 3 12 0s8-3 12 0 8 3 12 0",
  ],
];

export function ProcessIcon({
  index,
  className,
}: {
  index: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <svg
      viewBox="0 0 80 84"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      {paths[index % paths.length].map((d, i) => (
        <motion.path
          key={i}
          d={d}
          initial={reduce ? false : { pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true, margin: "-15% 0px" }}
          transition={{
            duration: 1.4,
            delay: 0.15 + i * 0.18,
            ease: [0.65, 0, 0.35, 1],
          }}
        />
      ))}
    </svg>
  );
}
