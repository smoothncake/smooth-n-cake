# Design System

> Status: **implemented** in `src/app/globals.css` (Tailwind v4 `@theme`) and `src/app/layout.tsx` (`next/font`). The palette and type direction come from the owner.

## Concept

A home cake atelier: a warm, quiet interface in which the cake photographs are the colour. The memorable moment is the hero photograph, with parallax and a line-by-line headline reveal. Everything around it stays disciplined.

## Colour

| Token            | Hex     | Use                                                                                 |
| ---------------- | ------- | ----------------------------------------------------------------------------------- |
| `ivory`          | #FAF7F2 | Page background                                                                     |
| `blush`          | #F1E5DC | Alternate sections, cards, order note                                               |
| `rose`           | #E8D4CB | Borders, dividers, cards                                                            |
| `champagne`      | #C6A46A | Hairlines, progress line, active states, footer wordmark. Never small text on ivory |
| `champagne-deep` | #8A6A36 | Small gold text on light backgrounds (meets AA)                                     |
| `espresso`       | #41342F | Text, primary buttons, footer, feature card                                         |
| `cocoa`          | #6E5D55 | Secondary text                                                                      |

## Typography

| Role     | Font                           | Notes                                                                                             |
| -------- | ------------------------------ | ------------------------------------------------------------------------------------------------- |
| Wordmark | **Yellowtail** (`font-script`) | A brush script that echoes the logo. Used only for the brand name and the "Your order note" title |
| Display  | **Fraunces** (`font-display`)  | Variable, with `SOFT` at 100 for rounded, "smooth" serifs. Light weight (300) for headings        |
| Body     | **Figtree** (`font-sans`)      | 15–18px, relaxed line-height                                                                      |

Headings are sentence case, with no all-caps eyebrow labels and no single-word accents.

## Shape and surface

- Images and cards have 2px corners. Only buttons and chips are pill-shaped.
- There are no shadows. Depth comes from tonal steps (ivory, blush, rose, espresso) and hairline borders.

## Motion (Motion for React, `motion/react`)

| Moment    | Behaviour                                                                                                                                             |
| --------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| Hero      | The headline lines rise from a mask on load. The image drifts at a slower speed and scales as you scroll (parallax), and the copy rises and fades out |
| Manifesto | Words brighten in step with scroll position                                                                                                           |
| Occasions | Pinned horizontal scroll on desktop; native snap scrolling on mobile                                                                                  |
| Process   | A champagne line draws down as you scroll, and each step lights up when reached                                                                       |
| Craft     | Parallax inside the image frame, a counter-moving frame, and a badge that rotates with scroll                                                         |
| Footer    | The large wordmark rises into place                                                                                                                   |
| Global    | A thin champagne scroll-progress bar at the top                                                                                                       |

All motion respects `prefers-reduced-motion`.

## Logo usage

- Header and footer use the typographic wordmark (`Wordmark`).
- The real round badge (`BrandBadge`) is masked to a circle so its black canvas never shows. It appears in the craft section, the footer and the favicon.
- The original 3D wordmark PNG (on black) is kept in `public/images/brand/` but not used yet; it suits dark backgrounds only.
