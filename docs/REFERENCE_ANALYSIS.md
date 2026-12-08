# Reference Analysis: Bakingo → Smooth 'n Cake

> Research and design planning only. Nothing here is implemented.
> **Date:** 2026-12-08 · **Reference:** https://www.bakingo.com/

## How to read this document

| Tag                | Meaning                                     |
| ------------------ | ------------------------------------------- |
| **[Observed]**     | Seen in Bakingo's fetched page content      |
| **[Not observed]** | Could not be determined with the tools used |
| **[Recommend]**    | My proposal for Smooth 'n Cake              |
| **[Confirm]**      | Needs a decision from the owner             |

### Method and limits

- **Pages fetched:** the homepage, one category page (`/birthday-cakes`) and one product page (`/p/cake/choco-truffle-cake0005choc`). All three returned HTTP 200.
- **How they were read:** with a fetcher that returns page content and markup. Only the first 40k characters of the category page were read; the rest came back as a summary, which I treated as unreliable and did not use.
- **No live browser:** none was available in this session. Rendered colours, fonts, spacing, hover effects, animations, scroll behaviour and responsive layouts were therefore **not observed**. Where they appear below, they are recommendations, not observations.
- **Next time:** the Playwright browser plugin is now installed and works from the next session, so these visual checks can be done then if you want them.
- **Copying:** no Bakingo images, logos or copy were downloaded or reused.

### Project asset status (checked first)

`public/images/*` and `docs/reference-screenshots/` contain **no files**. There is **no logo, no approved hero image and no cake photographs** in the project yet. The brief refers to an "existing approved hero photograph"; that image has not been added. **[Confirm]** Please supply it.

---

## 1. Reference website overview

**[Observed]** Bakingo is a large Indian online bakery: a high-volume e-commerce store with city-based delivery. The homepage is built for fast product discovery and checkout. Its main tools are a deep mega-menu, carousels of bestsellers, price and discount tags, ratings with review counts, delivery-speed promises (60-minute, 2-hour, same-day and midnight delivery) and a long SEO article.

Smooth 'n Cake has a different business model: a boutique showcase where enquiries happen on WhatsApp. Bakingo is useful as a lesson in **discovery and trust structure**, not as a visual or commercial template.

## 2. Homepage structure and section analysis

**[Observed]** Sections in order:

1. **Header:** logo at the left, a "Delivering to" location label, search icon, Track Order, Cart, Login/Signup.
2. **Mega-menu navigation** (details in §3).
3. **Hero banner carousel:** 7 slides of promotional banners (for example Strawberry and Anniversary).
4. **"What will you wish for?":** 9 category tiles (Classic, Bento, Designer, Desserts, Gourmet, Photo Cakes, 60 Minutes, Kids, Hampers).
5. **Bestsellers carousel:** 20 product cards and a "View All" link.
6. **Promo carousel:** a payment-offer banner and a brand-video banner.
7. **"Our promise":** 4 trust tiles (on-time delivery, 500+ designs, 2 Cr+ orders, baked fresh).
8. **Promo banner** with an "Unlock now" call to action.
9. **Long SEO article:** brand claims, product range, delivery options, 5 FAQs and 27 city links.
10. **Newsletter** sign-up, then the **footer**.

**Analysis:** the page puts discovery first and storytelling last. It is heavy on banners and has no visible craftsmanship or "about us" section on the homepage. Trust comes from numbers, not from people or process.

## 3. Navigation and information architecture

**[Observed]**

- **Top-level groups:** Cakes, Bento, Theme Cakes, By Relationship, Desserts & Hampers, Birthday, Anniversary, Occasions, Customized Cakes, Corporate Cakes, Savoury.
- **Mega-menu dimensions:** _Trending_, _By Type_ (eggless, photo, heart-shaped and so on), _By Flavour_ (11), _Delivery Cities_. The Theme Cakes menu splits into Kids, Characters and Grown-up.
- **Customers can arrive at a cake from four directions:** occasion, relationship ("for him/her"), type/theme and flavour.
- **Account menu:** orders, favourites, saved occasions, addresses, wallet, reviews, WhatsApp.
- **Category page:** breadcrumb, then a "Sort" control (options not in the markup), a 30-card grid, numbered pagination, an "Explore more" tile row, aggregate reviews and SEO text. **[Not observed]** Filter options and whether the mega-menu opens on hover or click.

**[Recommend]** Keep the idea of **several ways into the cakes** (occasion, style, audience) but at boutique scale: about five top-level items and no mega-menu. Navigation and filter design are covered in §§8 and 16.

## 4. Typography and visual design observations

**[Not observed]** Font families, sizes, weights and heading treatments were not in the fetched content.
**[Observed]** Headings are written conversationally ("What will you wish for?", "india loves", "our promise"). Section labels use mixed case, and the category tiles use ALL CAPS.
**[Recommend]** Borrow the warm, conversational headings. Do not borrow the mass-market styling.

## 5. Colour and background observations

**[Not observed]** No colour values were available. I won't describe Bakingo's palette without seeing it rendered. Smooth 'n Cake's palette is already defined in `DESIGN_SYSTEM.md`, and nothing here argues for changing it.

## 6. Layout and spacing patterns

**[Observed]** The structure is repetitive: carousel → tiles → carousel → banner → tiles. Discovery relies on horizontal carousels ("1 of N").
**[Not observed]** Actual spacing values and grid columns.
**[Recommend]** Avoid stacking carousels. Hidden carousel content is easy to miss, and the brief asks for sections that don't repeat. Each Smooth 'n Cake section should use a different layout (see §14).

## 7. Image presentation and cake card analysis

**[Observed]**

- **Cards** show 3–4 images, name, price, an optional "% OFF" tag, a star rating and review count, and an optional badge (Best Seller, New Arrival, Personalised). Each card is one link with no button label.
- **Product images** are served as square crops (`h-265,w-265`).
- **Product page:** a 4-image gallery with zoom, weight options with servings ("0.5 kg serves 4–5"), a 25-character cake message, the delivery date and a single "Buy Now" button with the price. Reviews include customer photos, and an "Eggless" badge appears.

**Analysis:** square crops keep the grid tidy but flatten tall tiered cakes. Price and discount tags make the cards feel transactional.

**[Recommend]**

- Keep each photo's **natural aspect ratio** (portrait suits tiered cakes).
- Cards show **name, a one-line description and occasion/style tags**. No prices or discounts. **[Confirm]** whether to show any pricing, such as "from" prices.
- Borrow **serving-size guidance** and the idea of **dietary badges** such as eggless. **[Confirm]** whether the bakery offers eggless or other dietary options.

## 8. Gallery design recommendations (key differentiator)

**[Recommend]** The portfolio should feel like a **curated exhibition, not a product grid.**

- **Layout:** an editorial masonry grid that keeps each photo's natural ratio. Use 3 columns on desktop, 2 on tablet and 2 narrow columns on mobile. Every 7th or so tile is a "feature" tile spanning two columns, which breaks the rhythm the way a magazine spread does. Gaps are small (8–12px), corners are square or barely rounded (2px), and there are no shadows.
- **Filters:** a row of text tabs: _All · Birthday · Wedding · Anniversary · Designer · Kids · Celebrations_. The active tab gets a thin champagne-gold underline. The selection is saved in the URL (`?occasion=wedding`) so it can be shared. On mobile the row scrolls horizontally. Hide any filter that has no photos. **[Confirm]** the final category list.
- **Hover (desktop):** the image scales very slightly (1.00 → 1.03), and the cake name and an "Enquire" link fade in on a soft ivory strip at the bottom. Nothing is hidden on touch devices: the name always shows below the image.
- **Expanded view (lightbox):** a full-height image, and a side panel on desktop (below the image on mobile) with the cake name, short description, tags, serving and tier notes if known, and two actions:
  - **"Create something similar"** (primary): opens WhatsApp with the cake prefilled.
  - **"Enquire about this cake"**: the same action, worded for a direct enquiry.

  Keyboard support: Esc closes, the arrow keys move between cakes, focus stays inside while open and returns afterwards. On mobile, swiping moves between cakes.

- **WhatsApp prefill:** use the existing `buildWhatsAppUrl({ cakeName, occasion })` helper. The message reads, for example: _"Hello Smooth 'n Cake! I'd like something similar to: Blush Rose Two-Tier (Wedding)."_ The number comes only from `NEXT_PUBLIC_WHATSAPP_NUMBER`, and the call to action hides if it isn't set.
- **Data:** add `slug` to `GalleryItem` so each cake can have its own link (`/gallery?cake=slug`) and, later, its own page for SEO. **[Confirm]** whether to give each cake its own page.
- **Pages:** the homepage shows a curated preview of about 8–10 cakes with a link to view the full portfolio. The full portfolio lives at `/gallery` and loads images lazily, with "Load more" rather than infinite scroll so the footer stays reachable.

## 9. Responsive design observations

**[Not observed]** Bakingo's breakpoints and mobile layout. **[Observed]** Swipeable carousels, a "menu" trigger in the markup and a footer link to download the app.
**[Recommend]**

- **Mobile header:** logo, menu icon and a WhatsApp icon. The menu is a full-screen ivory overlay with large serif links.
- **Sticky enquiry button:** after the hero scrolls out of view, a slim "Enquire on WhatsApp" bar appears at the bottom of mobile screens. It hides while the lightbox is open.
- **Breakpoints:** check at 360, 768, 1024 and 1440 or wider (as in CLAUDE.md).

## 10. Interaction and animation recommendations

**[Not observed]** Bakingo's interactions.
**[Recommend]**

- **Section reveals:** fade plus an 8–16px rise, about 400ms ease-out, playing once.
- **Header:** transparent over the hero, turning solid ivory with a hairline border after scrolling.
- **Links:** an underline that grows from left to right on nav links.
- **Buttons:** a colour shift only, with no bounce.
- **Gallery:** the subtle hover zoom above, and a cross-fade when filters change. Use `motion` layout animation only if it stays smooth.
- **Reduced motion:** when the visitor's system asks for reduced motion, the site shows its final states with no movement.

## 11. Conversion and enquiry journey

**[Observed]** Bakingo's path: browse → product page → pick weight and date → add a message → Buy Now. Conversion is driven by urgency (delivery speed, "today"), price (discounts, coupons) and social proof (ratings, review photos).

**[Recommend]** Smooth 'n Cake's path: **feel inspired → find a matching cake → enquire with context.**

1. Every gallery cake opens an enquiry with that cake's name filled in.
2. The custom-cake section gathers the key details (occasion, date, servings, theme) in a short guided form. That form **produces a WhatsApp message**; it does not submit anything to a server. It uses the existing `EnquiryDetails` fields.
3. A persistent but quiet call to action: an Enquire button in the header and the sticky bar on mobile.
4. Show lead-time guidance (for example "Book custom cakes X days ahead"). **[Confirm]** the real lead times.
5. Social proof comes from **genuine testimonials and real photos**, never invented ratings.

## 12. Features worth adapting from Bakingo

| Bakingo feature [Observed]                                          | Smooth 'n Cake adaptation [Recommend]                                                                                |
| ------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| Several ways into the cakes (occasion, type, relationship, flavour) | Gallery filters by occasion and style, plus an occasions section                                                     |
| "What will you wish for?" category tiles                            | An editorial occasions section (see §14)                                                                             |
| "Our promise" trust tiles                                           | Craftsmanship promises (made to order, hand-finished and so on). Only claims the owner confirms; no invented numbers |
| Serving size shown next to weight                                   | Serving guidance in the custom-cake section. **[Confirm]** sizes                                                     |
| Cake message field                                                  | A "message / inscription" field in the enquiry builder                                                               |
| Customer reviews with photos and occasion tags                      | Testimonials shown with the photo of the cake they ordered, if the customer consents                                 |
| Short FAQ                                                           | A small FAQ (ordering, lead time, delivery or pickup, dietary needs), using confirmed answers only                   |
| Breadcrumbs and per-product URLs                                    | Cake links you can share; page-level SEO                                                                             |

## 13. Features that should NOT be copied

- Mega-menus with dozens of links, and anything tied to cart, checkout, login, wallet or order tracking.
- Price, discount and coupon tags, payment-offer banners, and "unlock now" style promos.
- Urgency messaging (60-minute or "today" delivery).
- Promotional banner carousels as the hero.
- Uniform square crops.
- Long keyword-heavy SEO articles and walls of city links.
- Aggregate star scores and large order counts, unless the bakery has genuine, verifiable figures.
- Repeating the same carousel layout across sections.
- Any Bakingo imagery, copy, naming or branding.

## 14. Recommended Smooth 'n Cake homepage structure

**[Recommend]** Each section uses a different layout so the page never repeats itself.

| #   | Section                      | Layout idea                                                                                                                                                                              | Purpose                                   |
| --- | ---------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------- |
| 1   | **Header**                   | Logo on the left. Links: Cakes · Portfolio · Occasions · Our Story · **Enquire** (outlined button). Transparent, then solid ivory on scroll                                              | Orientation and a constant call to action |
| 2   | **Hero**                     | The approved hero photo, full bleed or a large asymmetric split. Serif headline, one-line promise, then "Explore our cakes" and "Design your cake" (WhatsApp)                            | Identity in about 3 seconds               |
| 3   | **Signature cakes**          | 3–4 cakes in a horizontal editorial row with mixed heights and generous captions. Not a carousel                                                                                         | The curated best work                     |
| 4   | **Portfolio preview** ★      | The masonry exhibition from §8, with filters, about 8–10 cakes and "View the full portfolio"                                                                                             | The core differentiator; builds desire    |
| 5   | **Custom cake experience**   | 4 steps shown as an illustrated path with large serif numerals, not a list: _Share your idea → We design together → Hand-crafted → Celebration day_. Ends in the guided WhatsApp builder | Turns inspiration into enquiries          |
| 6   | **Craftsmanship and story**  | A split layout: a real process photo on one side and a short story on the other, plus 3 confirmed craftsmanship promises in a quiet row                                                  | Trust through care                        |
| 7   | **Cakes for every occasion** | Tall portrait tiles (Birthday, Wedding, Anniversary, Kids, Celebrations), each linking to the filtered portfolio                                                                         | Discovery by moment                       |
| 8   | **Testimonials**             | One large serif pull-quote at a time, beside the photo of that cake, with gentle manual next and previous controls. Genuine quotes only                                                  | Social proof                              |
| 9   | **Final call to action**     | A full-width section in a deeper cream or soft pastel with a large serif line (for example "Let's create your cake") and one WhatsApp button                                             | Closing conversion                        |
| 10  | **Footer**                   | Logo, navigation, contact fields, social links, ordering note and copyright. Only fields the owner supplies are shown; nothing is invented                                               | Completeness                              |

**Change from the brief:** I moved the portfolio above the custom-cake process because inspiration should come before process. The brief allowed for changes to the order. **[Confirm]**
An FAQ section between 8 and 9 is optional. **[Confirm]**

## 15. Recommended design direction

**[Recommend]** I propose keeping the approved `DESIGN_SYSTEM.md` direction. The research supports it rather than challenging it. To make it concrete, I propose these additions. **They are not yet applied, and `DESIGN_SYSTEM.md` stays unchanged until you approve:**

| Area      | Proposal                                                                                                                                                                                                                                                                                                     |
| --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Concept   | **"The cake atelier":** a gallery-quiet interface where the photographs are the colour                                                                                                                                                                                                                       |
| Palette   | Ivory `#FBF7F0` (background), cream `#F3EBDD` (alternate sections), espresso `#2B211C` (text), muted taupe `#7A6A5E` (secondary text), champagne gold `#B8976A` (hairlines, active states and icons only), one pastel accent: blush `#E9C9C3` or sage `#C9D3C0` **[Confirm]**. To be checked for AA contrast |
| Type      | Display: **Cormorant Garamond** or **Fraunces** (serif). Body: **Inter** or **DM Sans**. All are free Google Fonts loaded through `next/font` **[Confirm]**                                                                                                                                                  |
| Shape     | Square or 2px corners on images, pill-shaped buttons only for the primary call to action. Few rounded cards (the brief warns against them)                                                                                                                                                                   |
| Detail    | Thin gold rules and small serif numerals as the only decoration                                                                                                                                                                                                                                              |
| Elevation | No shadows. Separate areas with tonal cream steps and hairline borders                                                                                                                                                                                                                                       |

## 16. Proposed component and layout ideas

**[Recommend]** For later implementation (not built now):

| Component                                                                                                                           | Location    |
| ----------------------------------------------------------------------------------------------------------------------------------- | ----------- |
| `SiteHeader`, `MobileMenu`, `SiteFooter`, `StickyEnquiryBar`                                                                        | `layout/`   |
| `Hero`, `SignatureCakes`, `PortfolioPreview`, `CustomCakeProcess`, `CraftStory`, `OccasionsGrid`, `Testimonials`, `FinalCta`        | `sections/` |
| `MasonryGallery`, `GalleryFilters`, `GalleryCard`, `CakeLightbox`                                                                   | `gallery/`  |
| `SectionHeading` (eyebrow, serif title, intro), `WhatsAppButton` (wraps `buildWhatsAppUrl`, hides when no number), `EnquiryBuilder` | `shared/`   |

Possible shadcn primitives: Dialog (lightbox base), Sheet (mobile menu), Tabs or ToggleGroup (filters), Input/Select (enquiry builder).

Data changes to make when implementing: add `slug` to `GalleryItem`, an optional `servings` and `tiers` to `Cake`, and an optional `featured` flag for gallery feature tiles.

## 17. Recommended implementation priorities

1. **Collect assets and facts:** logo, hero, 15–30 real gallery photos, the WhatsApp number, and confirmed claims and lead times. _This blocks a convincing build._
2. Design tokens and fonts in `globals.css` and `layout.tsx`, after the §15 approval.
3. Header, footer and `WhatsAppButton`.
4. Hero.
5. **Gallery:** masonry, filters, lightbox and enquiry prefill, with Playwright tests for filters and keyboard use.
6. Custom cake process and enquiry builder.
7. Signature cakes, occasions, craft story.
8. Testimonials, once genuine quotes exist.
9. SEO (metadata, sitemap, robots, Bakery JSON-LD), accessibility and performance pass, and visual QA at the 4 widths.

---

## Decisions needed from the owner

1. **Hero image and logo:** neither is in the project yet. Please supply both.
2. Approve the §15 additions to the design system: palette values, pastel choice and font pairing.
3. The homepage order in §14, including the portfolio coming before the process.
4. The gallery category list, and whether each cake gets its own page.
5. Whether any pricing is shown (none, or "from" prices).
6. Dietary options (eggless and others), serving sizes, lead times, delivery or pickup area.
7. Which trust claims are true and can be stated.
8. Whether to include an FAQ section, and its answers.
9. The WhatsApp number, contact details and social accounts (when ready).
