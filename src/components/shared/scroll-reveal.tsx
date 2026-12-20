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

/** Sleek caramel-to-butterscotch progress ribbon across the top edge as visitors scroll. */
export function ScrollProgress() {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  if (reduce) return null;

  return (
    <motion.div
      aria-hidden
      style={{ scaleX, transformOrigin: "0% 50%" }}
      className="from-caramel via-butterscotch to-gold pointer-events-none fixed inset-x-0 top-0 z-[60] h-[3px] bg-gradient-to-r"
    />
  );
}

/** Smooth scroll-triggered entrance with soft lift, scale & settle. */
export function ScrollReveal({
  children,
  delay = 0,
  y = 40,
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
      initial={reduce ? false : { opacity: 0, y, x, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, x: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.72, delay, ease: EASE }}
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
  const scale = useTransform(smooth, [0, 1], reduce ? [1, 1] : [0.92, 1]);
  const y = useTransform(smooth, [0, 1], reduce ? [0, 0] : [34, 0]);
  const opacity = useTransform(
    smooth,
    [0, 0.3, 1],
    reduce ? [1, 1, 1] : [0.25, 0.88, 1],
  );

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
