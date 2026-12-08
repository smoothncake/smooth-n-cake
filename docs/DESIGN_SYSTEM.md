# Design System

> Status: **implemented** in `src/app/globals.css` (Tailwind v4 `@theme inline`) and `src/app/layout.tsx` (`next/font`). Version 5: "Caramel Noir, light and dark": a light sugar page with dark ink panels, modelled on how the owner's reference site mixes the two.

## Concept

The hero is dark: the owner's butterscotch cake on black, full-bleed, ending in a layered wave (a butterscotch band behind a sugar wave) that flows into the light page. The wave dips low on the right so the whole cake stays visible. Below it the page turns light (sugar). Dark **rounded ink panels**, inset from the page edges, break up the light sections: the custom-cake banner, the gallery and the footer. That gives a light / dark rhythm with no seams.

The hero wave is the only wave: the owner asked for it. Never use gradient smudges, hairlines, drips, other waves or dome frames. The owner rejected all of them, and the drip look belongs to another client. Never add small kicker or eyebrow labels above headings, or "Step N" labels. The owner asked for them to be removed.

Page order:

1. Hero (dark)
2. Flavour marquee
3. Why choose us
4. Signature ice cakes
5. Customised cakes carousel
6. Custom cakes we make (pastel cards)
7. Custom cake banner (dark)
8. How it works
9. Gallery (dark)
10. Story
11. Order your cake: a guide to ordering through the chat assistant, with a five-step timeline
12. Footer (dark)

## Colour

| Token                      | Hex               | Use                                              |
| -------------------------- | ----------------- | ------------------------------------------------ |
| `sugar`                    | #FFF8F0           | Page background                                  |
| `vanilla`                  | #FBEEE0           | Soft fills, watermark text                       |
| `ink`                      | #0D0907           | Dark panels, hero, scrolled header               |
| `espresso`                 | #17110D           | Cards inside dark panels                         |
| `cream` / `latte`          | #FFF6EA / #CDB8A3 | Text on dark                                     |
| `butterscotch` / `-soft`   | #EAA53C / #F4BF66 | Primary buttons, featured card, active steps     |
| `gold`                     | #E6BE7A           | Footer details                                   |
| `cocoa` / `cocoa-soft`     | #2A1A10 / #6F5646 | Text on light                                    |
| `caramel` / `caramel-deep` | #A65A12 / #7E420C | Accents on light (4.9:1)                         |
| `cherry`                   | #D4483B           | Saved-favourite heart                            |
| `blush` … `sky`            | pastels           | Washes for the "Custom cakes we make" cards only |

WhatsApp send buttons keep WhatsApp green (#1F9D55). The chat window has its own `chat-*` tokens at the end of `globals.css`.

## Typography

| Role     | Font                           | Notes                                                                                      |
| -------- | ------------------------------ | ------------------------------------------------------------------------------------------ |
| Display  | **Norican** (`font-display`)   | A bold brush script, standing in for "Cream Cake", which is licensed for personal use only |
| Body     | **Outfit** (`font-sans`)       | Variable geometric sans                                                                    |
| Wordmark | **Yellowtail** (`font-script`) | Echoes the logo. Used for the wordmark only                                                |

## Components

- **Buttons** (`shared/buttons.ts`):
  - `primaryCta`: butterscotch background.
  - `ghostCta`: outlined, for dark panels.
  - `caramelCta`: for light cards.
- **Section heading** (`shared/section-heading.tsx`): a Norican title plus an optional intro. `tone="dark"` sets it inside ink panels. There is no kicker.
- **Cake card** (`sections/flavours.tsx`), styled after the owner's featured-food reference:
  - A white card with a round photo, a heart (favourites in localStorage) and a round **+** order button. There is no WhatsApp icon on the cards.
  - The first card, and any card on hover, turns butterscotch.
  - No prices or ratings until the owner supplies real ones.
- **Custom kinds cards** (`sections/custom-kinds.tsx`, data in `data/custom-kinds.ts`): pastel cards, each with an icon disc, a title, a line of copy and an arrow button that starts a WhatsApp enquiry for that occasion.
- **Gallery** (`gallery/gallery.tsx`): four photos in a staggered two-column mosaic, each tile with one larger outer corner, with the text beside it. Tapping a tile starts an enquiry about that cake.
- **Order guide** (`sections/order-guide.tsx`, steps in `data/order-steps.ts`): an "Open the chat" button, a preview of the chat's real first question, and a numbered timeline. There is no on-page form. Every `OrderLink` opens WhatsApp when a number is set, and otherwise opens the chat via `openChat()` in `lib/chat-events.ts`.
- **Footer** (`layout/site-footer.tsx`), styled after the owner's reference: a dark roast rounded panel with columns for the brand and socials, quick links, flavours and contact. A WhatsApp pill takes the place of a newsletter box (there is no newsletter). A leaf sprig sits in the corner.
- **Dark panel:** `bg-ink rounded-[36px] md:rounded-[52px]` inside `px-3 md:px-5` on the sugar page.

## Motion (`motion/react`)

| Moment  | Behaviour                                                                                                                    |
| ------- | ---------------------------------------------------------------------------------------------------------------------------- |
| Hero    | Headline lines rise from a mask. The cake scales in, then drifts with parallax                                               |
| Process | A butterscotch rail fills with scroll. Each step tile lights up as the rail reaches it, and its animated icon starts looping |
| Cards   | Staggered rise on view, lift on hover                                                                                        |
| Chat    | Panel pops in, typing dots, gentle pulse on the "Order now" launcher                                                         |

All motion respects `prefers-reduced-motion`. `html { overflow-anchor: none }` prevents scroll jumps caused by the parallax.
