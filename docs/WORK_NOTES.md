# Smooth n' Cake — Work Notes & Handoff

Last updated: 2026-12-08

## Live Deployment & Repository
- **GitHub Repository:** `https://github.com/smoothncake/smooth-n-cake` (`master` branch, latest tag `v1.2.0`, latest commit `36e3e91`)
- **Cloudflare Worker URL:** `https://smooth-n-cake.smoothncake-web.workers.dev`
- **Cloudflare KV Binding:** `SITE_KV` (Namespace ID: `3bbb53712d4146ed9e6839be64c91297`), configured in `wrangler.jsonc`
- **Instagram Link:** `https://www.instagram.com/smoothnkarthik?utm_source=qr&bqrl=MW0ybHJhb3F3c2Rsdw==` (`@smoothnkarthik`)
- **WhatsApp Number:** `918098334222` (`+91 80983 34222`)

## What Was Built & Updated
1. **Page Layout & Sections (`src/app/page.tsx`)**
   - Order: `Hero` → `Flavours` (Signature Ice Cakes) → `Features` (Why choose us?, dark `bg-ink`) → `CustomCakes` (no `"Custom"` watermark) → `Gallery` (29 real `@smoothnkarthik` photos in `public/images/gallery/cake-01.webp`…`cake-29.webp`) → `Story` (centered heading + mural, no 3 promise cards/badge/CTA) → `PromiseSection` (`bg-cocoa`, 4 honest promises) → `Testimonials` (hidden until at least 1 review is added in `/admin`) → `OrderGuide` (low-opacity cake backdrop + 4-step vertical icon-stepper card) → `SiteFooter` (dark `bg-ink` multi-column footer).
   - Removed the old `Process` ("From your idea to the first slice") section.
   - Added `ScrollProgress` bar and `ScrollReveal` animations (`src/components/shared/scroll-reveal.tsx`).
2. **Typography & Hero (`src/app/layout.tsx`, `src/app/globals.css`, `src/components/sections/hero.tsx`)**
   - Switched display/heading font to **Fraunces** paired with **Outfit** (body) and **Yellowtail** (wordmark).
   - Hero headline: `"Sweet Moments, Beautifully Baked."` with raised text spacing (`lg:pb-28`) and a single bottom wave curve.
3. **Full Shop Menu (`src/data/cakes.ts`, `src/data/images.ts`, `src/components/sections/flavours.tsx`)**
   - Added all **33 menu items** across 4 category tabs (`Flavours`, `Chocolate Flavours`, `Special Cakes`, `Special Chocolate`) in the 3D `CoverflowCarousel`.
   - Visually verified and matched cake photos; added optional `price` support (hidden until filled in `/admin`).
4. **Chatbot & WhatsApp Flow (`src/components/chat/*`, `src/lib/chat/guided.ts`, `src/components/shared/order-link.tsx`)**
   - Every Order button opens the Cake Assistant pre-seeded with the selected cake/occasion, walks through flavour, occasion, quantity/weight, date/time, customisation, cake message, and name, then drafts the WhatsApp order card.
   - Floating launcher shows only the animating `BrandBadge` logo with a direct WhatsApp enquiry button below it.
5. **Non-Technical `/admin` Dashboard & Cloudflare Worker (`src/app/admin/page.tsx`, `src/components/admin/image-field.tsx`, `src/lib/cms/*`, `worker/index.ts`)**
   - Passcode-protected (`/admin`, default `smooth2026`, changeable in **Assistant & Password**).
   - Editable: **Signature Cakes & Prices**, **Cake Gallery**, **Pop-up Ad** (`src/components/shared/promo-popup.tsx`), **Testimonials**, **Our Story**, **Customised Cakes**, **Why Us & Promise**, **Contact & Footer**, and **Assistant & Password** (Groq & OpenRouter key rotation).
   - **Save & Publish** writes to `SITE_KV` via `POST /api/admin/publish` and displays a *"Changes made successfully!"* pop-up with a **Visit Main Site** button.
   - Worker `/api/chat` uses Groq (`llama-3.1-8b-instant`) and OpenRouter (`meta-llama/llama-3.1-8b-instruct:free`) from `SITE_KV`.

## Optional Next Steps When Resuming
- Wire `ChatPanel` (`src/components/chat/chat-panel.tsx`) to call `/api/chat` when free-form questions are asked (currently it runs purely client-side via `guided.ts` + `rules.ts`).
- Add the confirmed shop street address and any cake prices via `/admin`.
- Replace remaining stock cake photos in `public/images/placeholder/` as the owner's own photography arrives.
