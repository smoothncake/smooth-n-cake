"use client";

import { useRef, type ReactNode } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";

const EASE = [0.22, 1, 0.36, 1] as const;

/** Smooth scroll-triggered entrance with noticeable glide & scale. */
export function ScrollReveal({
  children,
  delay = 0,
  y = 48,
  x = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  x?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y, x, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, x: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8, delay, ease: EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/** Scroll-linked fluid depth & spring scale for showcase sections. */
export function ScrollDepth({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "center center"],
  });
  const smooth = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    mass: 0.4,
  });
  const scale = useTransform(smooth, [0, 1], reduce ? [1, 1] : [0.9, 1]);
  const y = useTransform(smooth, [0, 1], reduce ? [0, 0] : [40, 0]);
  const opacity = useTransform(smooth, [0, 0.35, 1], reduce ? [1, 1, 1] : [0.2, 0.85, 1]);

  return (
    <motion.div
      ref={ref}
      style={{ scale, y, opacity }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
