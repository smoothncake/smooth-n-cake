# Design System

> Status: **implemented** in `src/app/globals.css` (Tailwind v4 `@theme inline`) and `src/app/layout.tsx` (`next/font`). Version 5: "Caramel Noir, light and dark": a light sugar page with dark ink panels, modelled on how the owner's reference site mixes the two.

## Concept

The hero is light: the owner's blueberry ice cake photo on a linen backdrop, full-bleed with the cake on the right, ending in a layered wave (a soft blueberry band behind a sugar wave). The headline is set in Gloock, in cocoa with a blueberry last line, deliberately unlike the script headline on the owner's other client site. Below the hero the page is light (sugar). Dark rounded ink panels, inset from the page edges, break up the light sections, and the footer is a slim full-width roast band.

The hero wave is the only wave: the owner asked for it. Never use gradient smudges, hairlines, drips, other waves or dome frames. The owner rejected all of them, and the drip look belongs to another client. Never add small kicker or eyebrow labels above headings, or "Step N" labels. The owner asked for them to be removed.

Page order:

1. Hero (light, blueberry photo)
2. Flavour marquee
3. Why choose us
4. Signature ice cakes
5. Customised cakes carousel
6. Custom cakes we make (pastel cards)
7. How it works
8. Gallery (dark): polaroid prints on a line
9. Story
10. Order your cake: a guide to ordering through the chat assistant, with a five-step timeline
11. Footer (slim, full width)

## Colour

| Token                      | Hex               | Use                                              |
| -------------------------- | ----------------- | ------------------------------------------------ |
| `sugar`                    | #FFF8F0           | Page background                                  |
| `vanilla`                  | #FBEEE0           | Soft fills, watermark text                       |
| `ink`                      | #0D0907           | Dark panels, scrolled header                     |
| `espresso`                 | #17110D           | Cards inside dark panels                         |
| `cream` / `latte`          | #FFF6EA / #CDB8A3 | Text on dark                                     |
| `butterscotch` / `-soft`   | #EAA53C / #F4BF66 | Primary buttons, featured card, active steps     |
| `gold`                     | #E6BE7A           | Footer details                                   |
| `cocoa` / `cocoa-soft`     | #2A1A10 / #6F5646 | Text on light                                    |
| `caramel` / `caramel-deep` | #A65A12 / #7E420C | Accents on light (4.9:1)                         |
| `linen`                    | #F6EBE1           | Hero backdrop (matches the photo)                |
| `blueberry`                | #3B3366           | Hero accent line, wave band, link hovers on hero |
| `cherry`                   | #D4483B           | Saved-favourite heart                            |
| `blush` … `sky`            | pastels           | Washes for the "Custom cakes we make" cards only |

WhatsApp send buttons keep WhatsApp green (#1F9D55). The chat window has its own `chat-*` tokens at the end of `globals.css`.

## Typography

| Role     | Font                           | Notes                                                                                      |
| -------- | ------------------------------ | ------------------------------------------------------------------------------------------ |
| Display  | **Norican** (`font-display`)   | A bold brush script, standing in for "Cream Cake", which is licensed for personal use only |
| Hero     | **Gloock** (`font-hero`)       | A warm, high-contrast serif for the hero headline only                                     |
| Body     | **Outfit** (`font-sans`)       | Variable geometric sans                                                                    |
| Wordmark | **Yellowtail** (`font-script`) | Echoes the logo. Used for the wordmark only                                                |

## Components

- **Buttons** (`shared/buttons.ts`):
  - `primaryCta`: butterscotch background.
  - `ghostCta`: outlined, for dark panels.
  - `caramelCta`: for light cards.
- **Section heading** (`shared/section-heading.tsx`): a Norican title plus an optional intro. `tone="dark"` sets it inside ink panels. There is no kicker.
- **Signature ice cakes** (`sections/flavours.tsx`): a 3D coverflow (`ui/coverflow-carousel.tsx`) of the eight flavours with arrows and dots. Below it, the centred cake's name, description, Signature or Sample photo tags, and an "Order" button.
- **Custom kinds cards** (`sections/custom-kinds.tsx`, data in `data/custom-kinds.ts`): pastel cards, each with an icon disc, a title, a line of copy and an arrow button that starts a WhatsApp enquiry for that occasion.
- **Gallery** (`gallery/gallery.tsx`): instant-photo prints pegged to a sagging butterscotch string (`ui/polaroid-line-carousel.tsx`), on a dark ink panel. Drag, arrows, keys and autoplay. An "Order a cake like this" button follows the print in the centre. Placeholder photos say "(Sample photo)" in the caption.
- **Order guide** (`sections/order-guide.tsx`, steps in `data/order-steps.ts`): an "Open the chat" button, a preview of the chat's real first question, and a numbered timeline. There is no on-page form. Every `OrderLink` opens WhatsApp when a number is set, and otherwise opens the chat via `openChat()` in `lib/chat-events.ts`.
- **Footer** (`layout/site-footer.tsx`): a slim, full-width roast band with rounded top corners. One row holds the logo, links and socials; a second row holds the contact details and copyright.
- **Dark panel:** `bg-ink rounded-[36px] md:rounded-[52px]` inside `px-3 md:px-5` on the sugar page.

## Motion (`motion/react`)

| Moment  | Behaviour                                                                                                                    |
| ------- | ---------------------------------------------------------------------------------------------------------------------------- |
| Hero    | Headline lines rise from a mask. The cake scales in, then drifts with parallax                                               |
| Process | A butterscotch rail fills with scroll. Each step tile lights up as the rail reaches it, and its animated icon starts looping |
| Cards   | Staggered rise on view, lift on hover                                                                                        |
| Chat    | Panel pops in, typing dots, gentle pulse on the "Order now" launcher                                                         |

All motion respects `prefers-reduced-motion`. `html { overflow-anchor: none }` prevents scroll jumps caused by the parallax.
