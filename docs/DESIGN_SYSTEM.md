# Design System

> Status: **implemented** in `src/app/globals.css` (Tailwind v4 `@theme inline`) and `src/app/layout.tsx` (`next/font`). Version 5: "Caramel Noir, light and dark": a light sugar page with dark ink panels, modelled on how the owner's reference site mixes the two.

## Concept

The hero is light: the owner's caramel hazelnut crunch cake photo on a linen backdrop, full-bleed with the cake on the right. The headline (Gloock, cocoa with a caramel-deep last line) is capped at 40vw so it always sits in the empty left side of the photo and never covers the cake. The hero ends in a layered wave (a soft caramel band behind a sugar wave). Below it the page is light (sugar). The gallery is a full-screen toffee band with no rounded corners, and the footer is a slim, full-width, square-cornered roast band. The navbar has the logo on the left, links centred and the order button on the right.

The hero wave is the only wave: the owner asked for it. Never use gradient smudges, hairlines, drips, other waves or dome frames. The owner rejected all of them, and the drip look belongs to another client. Never add small kicker or eyebrow labels above headings, or "Step N" labels. The owner asked for them to be removed.

Page order:

1. Hero (light, caramel cake photo)
2. Why choose us
3. Signature ice cakes (coverflow)
4. Customised cakes carousel
5. Gallery (full-screen toffee band, polaroid prints on a line)
6. How it works
7. Story
8. Order your cake: a guide to ordering through the chat assistant, with a five-step timeline
9. Footer (slim, full width, square)

The owner may swap section order later.

## Colour

| Token                      | Hex               | Use                                          |
| -------------------------- | ----------------- | -------------------------------------------- |
| `sugar`                    | #FFF8F0           | Page background                              |
| `vanilla`                  | #FBEEE0           | Soft fills, watermark text                   |
| `ink`                      | #0D0907           | Dark panels, scrolled header                 |
| `espresso`                 | #17110D           | Cards inside dark panels                     |
| `cream` / `latte`          | #FFF6EA / #CDB8A3 | Text on dark                                 |
| `butterscotch` / `-soft`   | #EAA53C / #F4BF66 | Primary buttons, featured card, active steps |
| `gold`                     | #E6BE7A           | Footer details                               |
| `cocoa` / `cocoa-soft`     | #2A1A10 / #6F5646 | Text on light                                |
| `caramel` / `caramel-deep` | #A65A12 / #7E420C | Accents on light (4.9:1)                     |
| `linen`                    | #FCF0E4           | Hero backdrop (matches the photo)            |
| `toffee`                   | #F2DCC2           | Full-screen gallery band                     |
| `cherry`                   | #D4483B           | Saved-favourite heart                        |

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
  - `heroCta`: cocoa with cream text, for the light hero and the toffee gallery.
  - `primaryCta`: butterscotch background.
  - `ghostCta`: outlined, for dark panels.
  - `caramelCta`: for light cards.
- **Section heading** (`shared/section-heading.tsx`): a Norican title plus an optional intro. `tone="dark"` sets it inside ink panels. There is no kicker.
- **Signature ice cakes** (`sections/flavours.tsx`): a 3D coverflow (`ui/coverflow-carousel.tsx`) of the eight flavours with arrows and dots. Below it, the centred cake's name, description, Signature or Sample photo tags, and an "Order" button.
- **Gallery** (`gallery/gallery.tsx`): a full-screen toffee band (no rounded corners) with instant-photo prints pegged to a caramel string (`ui/polaroid-line-carousel.tsx`). Drag, arrows, keys and autoplay. An "Order a cake like this" button follows the print in the centre. Placeholder photos say "(Sample photo)" in the caption.
- **Order guide** (`sections/order-guide.tsx`, steps in `data/order-steps.ts`): an "Open the chat" button, a preview of the chat's real first question, and a numbered timeline. There is no on-page form. Every `OrderLink` opens WhatsApp when a number is set, and otherwise opens the chat via `openChat()` in `lib/chat-events.ts`.
- **Footer** (`layout/site-footer.tsx`): a slim, full-width roast band with square corners. One row holds the logo, links and socials; a second row holds the contact details and copyright.

## Motion (`motion/react`)

| Moment  | Behaviour                                                                                                                    |
| ------- | ---------------------------------------------------------------------------------------------------------------------------- |
| Hero    | Headline lines rise from a mask. The cake scales in, then drifts with parallax                                               |
| Process | A butterscotch rail fills with scroll. Each step tile lights up as the rail reaches it, and its animated icon starts looping |
| Cards   | Staggered rise on view, lift on hover                                                                                        |
| Chat    | Panel pops in, typing dots, gentle pulse on the "Order now" launcher                                                         |

All motion respects `prefers-reduced-motion`. `html { overflow-anchor: none }` prevents scroll jumps caused by the parallax.
