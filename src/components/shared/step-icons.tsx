"use client";

import { motion } from "motion/react";

/**
 * Animated line icons for the "How it works" steps. Each one loops a small
 * motion while `active` (its step is lit) and rests otherwise.
 */
interface IconProps {
  active: boolean;
  className?: string;
}

const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

const loop = (duration: number, delay = 0) => ({
  duration,
  delay,
  repeat: Infinity,
  ease: "easeInOut" as const,
});

/** 1. Share your idea: a chat bubble with typing dots. */
function ChatIcon({ active, className }: IconProps) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden>
      <path
        {...stroke}
        d="M14 12h36a7 7 0 0 1 7 7v19a7 7 0 0 1-7 7H30l-11 9v-9h-5a7 7 0 0 1-7-7V19a7 7 0 0 1 7-7Z"
      />
      {[22, 32, 42].map((cx, i) => (
        <motion.circle
          key={cx}
          cx={cx}
          cy={28.5}
          r={3.2}
          fill="currentColor"
          animate={active ? { y: [0, -4.5, 0] } : { y: 0 }}
          transition={active ? loop(0.9, i * 0.15) : { duration: 0.3 }}
        />
      ))}
    </svg>
  );
}

/** 2. Customise it: three sliders finding their setting. */
function SlidersIcon({ active, className }: IconProps) {
  const knobs = [
    { y: 18, from: 20, to: 42 },
    { y: 32, from: 44, to: 24 },
    { y: 46, from: 28, to: 46 },
  ];
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden>
      {knobs.map((k, i) => (
        <g key={k.y}>
          <line {...stroke} x1={9} x2={55} y1={k.y} y2={k.y} opacity={0.55} />
          <motion.circle
            cy={k.y}
            r={5.5}
            {...stroke}
            fill="var(--tile)"
            initial={{ cx: k.from }}
            animate={active ? { cx: [k.from, k.to, k.from] } : { cx: k.from }}
            transition={active ? loop(3.2, i * 0.35) : { duration: 0.4 }}
          />
        </g>
      ))}
    </svg>
  );
}

/** 3. Handbaked with love: a whisk mixing in a bowl. */
function WhiskIcon({ active, className }: IconProps) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden>
      <motion.g
        style={{ originX: "32px", originY: "40px" }}
        animate={active ? { rotate: [-16, 16, -16] } : { rotate: 0 }}
        transition={active ? loop(1.4) : { duration: 0.4 }}
      >
        <line {...stroke} x1={32} y1={4} x2={32} y2={17} />
        <path {...stroke} d="M32 17c-7 6-8 15-3 20h6c5-5 4-14-3-20Z" />
        <path {...stroke} d="M32 17c-2 6-2 14 0 20" opacity={0.7} />
      </motion.g>
      <path
        {...stroke}
        fill="var(--tile)"
        d="M7 34h50c0 11-11 20-25 20S7 45 7 34Z"
      />
      <line {...stroke} x1={22} y1={58} x2={42} y2={58} />
      <motion.path
        {...stroke}
        d="M18 41c4 3 9 3 14 0s10-3 14 0"
        opacity={0.6}
        animate={active ? { pathLength: [0.2, 1, 0.2] } : { pathLength: 1 }}
        transition={active ? loop(1.4) : { duration: 0.4 }}
      />
    </svg>
  );
}

/** 4. Celebrate: a cake with a flickering candle and twinkles. */
function CakeIcon({ active, className }: IconProps) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden>
      <motion.path
        d="M32 5c3.5 4.5 4.6 6.8 4.6 8.9a4.6 4.6 0 0 1-9.2 0c0-2.1 1.1-4.4 4.6-8.9Z"
        fill="currentColor"
        style={{ originX: "32px", originY: "18px" }}
        animate={
          active
            ? { scaleY: [1, 1.2, 0.9, 1.1, 1], rotate: [0, -4, 3, -2, 0] }
            : { scaleY: 1, rotate: 0 }
        }
        transition={active ? loop(1.3) : { duration: 0.3 }}
      />
      <rect {...stroke} x={29.5} y={21} width={5} height={11} rx={1.5} />
      <path
        {...stroke}
        d="M11 32h42a3 3 0 0 1 3 3v17a4 4 0 0 1-4 4H12a4 4 0 0 1-4-4V35a3 3 0 0 1 3-3Z"
      />
      <path
        {...stroke}
        d="M8 40c4 0 4 4 8 4s4-4 8-4 4 4 8 4 4-4 8-4 4 4 8 4 4-4 8-4"
      />
      {[
        { x: 12, y: 16, d: 0 },
        { x: 52, y: 13, d: 0.6 },
      ].map((s) => (
        <motion.path
          key={s.x}
          d={`M${s.x} ${s.y - 5}l1.3 3.7 3.7 1.3-3.7 1.3-1.3 3.7-1.3-3.7-3.7-1.3 3.7-1.3Z`}
          fill="currentColor"
          style={{ originX: `${s.x}px`, originY: `${s.y}px` }}
          animate={
            active
              ? { scale: [0.4, 1.1, 0.4], opacity: [0.3, 1, 0.3] }
              : { scale: 0.8, opacity: 0.6 }
          }
          transition={active ? loop(1.6, s.d) : { duration: 0.3 }}
        />
      ))}
    </svg>
  );
}

const icons = [ChatIcon, SlidersIcon, WhiskIcon, CakeIcon];

export function StepIcon({ index, ...props }: IconProps & { index: number }) {
  const Icon = icons[index % icons.length];
  return <Icon {...props} />;
}
