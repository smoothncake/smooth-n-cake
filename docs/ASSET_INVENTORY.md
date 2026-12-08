# Asset Inventory

> The logo and brand assets are always the owner's own. Never generate or invent them. Until the bakery's own cake photos arrive, the owner has approved **temporary** stock photos. They are flagged `placeholder: true` in `src/data/images.ts` and labelled "Sample photo" on the site.

## Owner-supplied assets

| File                                                    | Dimensions | Used in                             |
| ------------------------------------------------------- | ---------- | ----------------------------------- |
| `public/images/brand/smooth-n-cake-badge.png`           | 2048×2048  | Header, footer, chat, favicon       |
| `public/images/brand/smooth-n-cake-wordmark.png`        | —          | Not used yet (3D wordmark on black) |
| `public/images/hero/caramel-hazelnut-crunch-cake.png`   | 1679×937   | Hero, Open Graph                    |
| `public/images/hero/butterscotch-caramel-cake-hero.png` | 1679×937   | Butterscotch card, gallery          |
| `public/images/hero/blueberry-vanilla-cake-hero.png`    | 1679×937   | Blueberry card, gallery             |
| `public/images/craftsmanship/smooth-n-cake-mural.png`   | 1254×1254  | Story card, footer card             |

## Temporary placeholders (`public/images/placeholder/`)

These come from Unsplash under the [Unsplash License](https://unsplash.com/license): free to use, no attribution required. Each one is 1600px wide. Replace them with the bakery's photos and delete them when those arrive.

| File                           | Unsplash photo ID |
| ------------------------------ | ----------------- |
| butterscotch-caramel-slice.jpg | GAauSStia3s       |
| pineapple-cream-cake.jpg       | nIFmcMvnxbI       |
| white-forest-cherry-cake.jpg   | ibVD6ZZCwKY       |
| black-forest-slice.jpg         | eOcKHriNVk4       |
| strawberry-cream-slice.jpg     | gSjDUrtYsO4       |
| chocolate-truffle-cake.jpg     | gRZYR210m0U       |
| red-velvet-birthday-cake.jpg   | n_8u1YWp9eY       |
| wedding-four-tier-roses.jpg    | U7N6XFvTBjU       |
| theme-camping-cake.jpg         | r4007eXxT1U       |
| kids-sprinkle-cake.jpg         | u3nVDmTva9w       |
| berry-tiered-cake.jpg          | \_B7shfNUXEA      |

The source page for each photo is `https://unsplash.com/photos/<ID>`.

## Rules

- **Naming:** kebab-case and descriptive, for example `strawberry-rose-tier-01.jpg`.
- **Format:** JPEG, WebP or PNG. `next/image` serves modern formats automatically.
- **Size:** the long edge should be about 2400px at most, and quality must not drop visibly.
- **Aspect ratio:** keep the original and record the real `width`/`height` in `src/data/images.ts`.
- Don't commit duplicates, unused exports or raw camera files.
