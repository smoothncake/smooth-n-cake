# Design System

> Status: **implemented** in `src/app/globals.css` (Tailwind v4 `@theme inline`) and `src/app/layout.tsx` (`next/font`). Version 3: "Butterscotch & Toffee", built around the owner's signature butterscotch cake photo.

## Concept

The site is led by photos, and the cakes supply the colour. The memorable moment is the hero: the butterscotch cake melts into the page with no frame or box, its edges dissolved by a mask over soft butterscotch and honey glows. Every section uses the same tones, and sections flow into each other through smooth gradients and blurred smudges, never hairlines or hard edges.

## Colour

| Token                         | Hex                | Use                                                                    |
| ----------------------------- | ------------------ | ---------------------------------------------------------------------- |
| `cream`                       | #FFFAF1            | Page background, cards                                                 |
| `custard`                     | #FDF1DC            | Soft panels, icon discs, form panel                                    |
| `honey` / `honey-deep`        | #F9E4C2 / #F2D09B  | Section washes, photo backgrounds, blobs                               |
| `caramel` / `caramel-deep`    | #A65A12 / #7E420C  | Primary buttons, active states, icons, focus ring (4.9:1 on cream)     |
| `cocoa` / `cocoa-soft`        | #3B2016 / #7A5546  | Headings and body text, secondary text (5.2:1 on honey)                |
| `toffee` / `toffee-deep`      | #5B2F10 / #3F1F09  | Footer, lightbox and hover overlays                                    |
| `butterscotch`                | #E8A33A            | Glows, script accents on dark backgrounds                              |
| `gold`                        | #E6BE7A            | Footer details: headings, icons, frames                                |

WhatsApp buttons keep WhatsApp green (#1F9D55) so they are recognisable.

## Typography

| Role     | Font                           | Notes                                                                       |
| -------- | ------------------------------ | --------------------------------------------------------------------------- |
| Wordmark | **Yellowtail** (`font-script`) | Brush script that echoes the logo. Also used for short section kickers      |
| Display  | **Gloock** (`font-display`)    | High-contrast serif with soft ball terminals. One weight (400) and no italic, so never set it italic |
| Body     | **Outfit** (`font-sans`)       | Variable geometric sans, round and friendly. 15–19px                        |

## Transitions and surfaces

- `src/components/shared/edges.tsx` exports:
  - `Smudge`: an absolutely positioned radial-gradient glow.
  - `blend`: vertical section-background gradients (`creamHoneyCream`, `creamCustard`, `custardHoneyCream`, `creamHoney`).

  Neighbouring sections share their edge colour, so there is never a visible seam.
- The footer begins with a transparent-to-toffee gradient overlay, so the page melts into it.
- Hero photo: a CSS `mask-image` (horizontal and vertical linear gradients, intersected) fades the photo's vignette into the page. A light `brightness/sepia` filter warms its grey backdrop to cream.
- Cards: large radii (22–32px), with soft, low-opacity cocoa shadows.

## Motion (`motion/react`)

| Moment       | Behaviour                                                                                                  |
| ------------ | ---------------------------------------------------------------------------------------------------------- |
| Hero         | Headline lines rise from a mask. The cake fades and settles in, then drifts with parallax. On desktop only, the copy rises and fades as you scroll |
| Marquee      | Endless ribbon of flavour names                                                                            |
| Flavours     | Snap carousel with arrows and dots                                                                         |
| Custom cakes | Centre slide with direction-aware transitions. Offset frames on the side cards                            |
| Process      | Line-art icons and a dashed connector draw on view                                                         |
| Gallery      | Animated filter pill (`layoutId`), masonry re-layout, and a lightbox with keyboard support                |
| Story        | Mural arch with parallax and rotation                                                                      |

All motion respects `prefers-reduced-motion`. `html { overflow-anchor: none }` stops scroll anchoring fighting the parallax, which caused page jumps.

## Logo usage

- The header and footer use the Yellowtail `Wordmark` next to the real round badge (`BrandBadge`). The badge is masked to a circle so its black canvas never shows.
- The favicon (`src/app/icon.png`) is cropped from the real badge.
