import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";

/**
 * Soft colour "smudge": a large radial glow used to blend sections into each
 * other instead of hard edges. Position it with className; purely decorative.
 */
export function Smudge({
  color,
  className,
  style,
}: {
  color: string;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <div
      aria-hidden
      className={cn("pointer-events-none absolute rounded-full", className)}
      style={{
        background: `radial-gradient(closest-side, ${color}, transparent)`,
        ...style,
      }}
    />
  );
}

/** Vertical gradient backgrounds that let neighbouring sections melt together. */
export const blend = {
  creamHoneyCream:
    "linear-gradient(180deg, var(--color-cream) 0%, var(--color-honey) 22%, var(--color-honey) 78%, var(--color-cream) 100%)",
  creamCustard:
    "linear-gradient(180deg, var(--color-cream) 0%, var(--color-custard) 30%, var(--color-custard) 100%)",
  custardHoneyCream:
    "linear-gradient(180deg, var(--color-custard) 0%, #fcecd6 45%, var(--color-cream) 100%)",
  creamHoney:
    "linear-gradient(180deg, var(--color-cream) 0%, var(--color-honey) 35%, var(--color-honey) 100%)",
} as const;
