"use client";

import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;

interface Props {
  title: string;
  intro?: string;
  align?: "center" | "left";
  /** "light" for the sugar page (default), "dark" inside ink panels. */
  tone?: "light" | "dark";
  id?: string;
  className?: string;
}

/** Creamy Script display title with gentle scroll-triggered entrance and short intro. */
export function SectionHeading({
  title,
  intro,
  align = "center",
  tone = "light",
  id,
  className,
}: Props) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.65, ease: EASE }}
      className={cn(
        align === "center" ? "mx-auto text-center" : "",
        "max-w-3xl",
        className,
      )}
    >
      <h2
        id={id}
        className={cn(
          "font-creamy text-[clamp(2.25rem,4.6vw,3.75rem)] leading-[1.22] font-normal not-italic",
          tone === "dark" ? "text-cream" : "text-cocoa",
        )}
      >
        {title}
      </h2>
      {intro && (
        <p
          className={cn(
            "mt-3.5 text-[16.5px] leading-relaxed",
            tone === "dark" ? "text-latte" : "text-cocoa-soft",
          )}
        >
          {intro}
        </p>
      )}
    </motion.div>
  );
}
