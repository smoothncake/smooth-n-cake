# Design System

> Status: **implemented** in `src/app/globals.css` (Tailwind v4 `@theme inline`) and `src/app/layout.tsx` (`next/font`). Version 4: "Caramel Noir", set by the owner's dark butterscotch-cake photo.

## Concept

A dark, moody dessert boutique. The butterscotch cake glows out of near-black in the hero, its dark edges dissolving into the page. Light product cards (styled after the owner's "best sellers" reference) and the cream mural card stand out against the dark background. Sections sit as **rounded espresso panels** floating on ink. There are no gradient smudges, hairlines, drips or waves: the owner rejected all of them.

## Colour

| Token                             | Hex               | Use                                                        |
| --------------------------------- | ----------------- | ---------------------------------------------------------- |
| `ink`                             | #0D0907           | Page background                                            |
| `espresso`                        | #17110D           | Rounded section panels, footer panel                       |
| `roast` / `roast-light`           | #221914 / #2E231C | Dark cards (features, steps, form, promises)               |
| `cream`                           | #FFF6EA           | Text on dark; light card background                        |
| `latte`                           | #CDB8A3           | Secondary text on dark (10:1 on ink)                       |
| `butterscotch` / `-soft`          | #EAA53C / #F4BF66 | Primary buttons (ink text), active states, icons, focus    |
| `gold`                            | #E6BE7A           | Footer details                                             |
| `oat`                             | #F3EBE1           | Photo backdrop inside light cards                          |
| `cocoa` / `cocoa-soft`            | #2A1A10 / #6F5646 | Text on light cards                                        |
| `caramel` / `caramel-deep`        | #A65A12 / #7E420C | Accents and buttons on light cards (4.9:1)                 |

WhatsApp send buttons keep WhatsApp green (#1F9D55). The chat window has its own `chat-*` tokens at the end of `globals.css`.

## Typography

| Role     | Font                           | Notes                                                                         |
| -------- | ------------------------------ | ----------------------------------------------------------------------------- |
| Display  | **Caprasimo** (`font-display`) | A soft, chunky dessert-shop serif. One weight (400), no italic                |
| Body     | **Outfit** (`font-sans`)       | Variable geometric sans                                                       |
| Wordmark | **Yellowtail** (`font-script`) | Brush script that echoes the logo; also short section kickers                 |

## Components

- **Buttons** (`shared/buttons.ts`):
  - `primaryCta`: butterscotch background, for dark backgrounds.
  - `ghostCta`: outlined.
  - `caramelCta`: for light cards.
- **Cake card** (`sections/flavours.tsx`):
  - A cream card with an oat photo well and a "Signature" badge on butterscotch and blueberry.
  - A heart that saves the cake to favourites (localStorage, `lib/favourites.ts`).
  - A round caramel WhatsApp order button.
  - No ratings or prices until the owner supplies real ones.
- **Section panel:** `bg-espresso rounded-[36px] md:rounded-[52px]` inside `bg-ink px-3 md:px-5`.
- **Hero photo:** a CSS `mask-image` (horizontal and vertical linear gradients, intersected) fades the photo's already-dark edges into `ink`.

## Motion (`motion/react`)

| Moment       | Behaviour                                                                                                     |
| ------------ | ------------------------------------------------------------------------------------------------------------- |
| Hero         | Headline lines rise from a mask. The cake fades and settles in, then drifts with parallax. On desktop only, the copy fades as you scroll |
| Process      | A butterscotch rail fills with scroll (horizontal on desktop, vertical on mobile). Each step lights up as the rail reaches it, and its animated icon starts looping (typing dots, sliding knobs, whisk, flickering candle) |
| Cards        | Staggered rise on view, lift on hover                                                                         |
| Gallery      | Animated filter pill, masonry re-layout, keyboard lightbox                                                    |
| Chat         | Panel pops in, typing dots, gentle pulse on the "Order now" launcher                                          |

All motion respects `prefers-reduced-motion`. `html { overflow-anchor: none }` prevents scroll jumps caused by the parallax.
