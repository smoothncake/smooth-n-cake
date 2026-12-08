# Architecture

## Stack

| Layer      | Choice                                                                    |
| ---------- | ------------------------------------------------------------------------- |
| Framework  | Next.js 16.5 (App Router, Turbopack, `src/` directory)                    |
| UI         | React 19.3, TypeScript 5 (strict)                                         |
| Styling    | Tailwind CSS 4.3, configured in CSS in `src/app/globals.css`              |
| Components | shadcn/ui 4 (`base-nova` style, `@base-ui/react`), `cn` for class merging |
| Motion     | `motion` 15 (`motion/react`)                                              |
| Icons      | `lucide-react`                                                            |
| Testing    | Playwright 1.65 (desktop Chromium and mobile WebKit)                      |
| Hosting    | Vercel-compatible, not yet deployed                                       |

## Directory layout

```
src/
  app/                 routes, root layout, metadata
  components/
    layout/            site chrome (header, footer)
    sections/          page sections
    gallery/           gallery grid, filters, lightbox
    shared/            reusable building blocks
    ui/                shadcn/ui primitives
  config/
    site.ts            business configuration (name, description, contact)
    whatsapp.ts        WhatsApp number (from env) and default message
  data/                typed content: cakes, gallery, occasions, testimonials, navigation
  lib/
    utils.ts           cn()
    whatsapp.ts        buildEnquiryMessage(), buildWhatsAppUrl()
  types/content.ts     content types: Cake, GalleryItem, Occasion, Testimonial, NavItem, ImageAsset
public/images/         real assets (see ASSET_INVENTORY.md)
tests/e2e/             Playwright specs
docs/                  documentation and reference screenshots
```

## Data flow

1. Content is stored as typed arrays in `src/data/*`. Each image is an `ImageAsset` with `src`, `alt`, `width` and `height`, so `next/image` can reserve space and avoid layout shift.
2. Server Components import the data and render the sections. Client Components exist only where interaction needs them (filters, lightbox, animation).
3. Every enquiry CTA calls `buildWhatsAppUrl(details)`. It reads `NEXT_PUBLIC_WHATSAPP_NUMBER` and returns `null` when the number isn't set, and CTAs hide themselves when they get `null`.

No CMS or database is planned. If content updates become frequent later, a headless CMS can replace `src/data/*` without changing the components.

## Environment

| Variable                      | Purpose                                     |
| ----------------------------- | ------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL`        | Canonical URL for metadata                  |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | WhatsApp number for enquiries (digits only) |

Both variables are public: they are sent to the browser. No secrets are needed.
