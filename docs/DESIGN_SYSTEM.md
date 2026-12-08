# Design System

> Status: **direction agreed, tokens not yet implemented.** Tokens and fonts are added to `src/app/globals.css` (Tailwind v4 `@theme`) and `src/app/layout.tsx` (`next/font`) once the design is approved. Until then, the scaffold's default shadcn `neutral` theme and Geist fonts remain in place.

## Character

A premium boutique cake brand: calm, editorial and led by photography. The cakes are the hero, and the interface stays quiet around them.

## Colour (intent)

| Role       | Direction                                                     |
| ---------- | ------------------------------------------------------------- |
| Background | Warm ivory and cream                                          |
| Surface    | A slightly deeper cream for cards and sections                |
| Text       | A warm near-black or espresso brown, never pure #000          |
| Accent     | Soft pastels (blush, sage or similar), used sparingly         |
| Detail     | Subtle champagne gold for rules, small icons and hover states |

All text must meet WCAG AA contrast. Gold and pastel shades are for decoration, not body text.

## Typography (intent)

- **Display:** an elegant serif for headings and large editorial moments.
- **Body:** a clean, modern sans-serif.
- The two families are chosen during the design phase and loaded through `next/font` (self-hosted, no layout shift).

## Layout

- Generous whitespace, editorial asymmetry where it serves the photography, and a restrained grid.
- Mobile-first. Check at 360, 768, 1024 and 1440 or more.

## Imagery

Use real cake photography only and keep each photo's original aspect ratio. No stock or AI-generated substitutes.

## Motion

Subtle fade and translate on reveal (about 200–600ms, ease-out, plays once) and gentle hover states. Respect `prefers-reduced-motion`. Use the `motion/react` library.

## Avoid

Template looks, heavy gradients, glassmorphism, heavy shadows, clutter, unnecessary decoration and complicated animation.

## Components

UI primitives come from shadcn/ui (`base-nova` style on Base UI) and are restyled to these tokens. Add them with `npx shadcn@latest add <name>`.
