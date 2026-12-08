import type { ImageAsset } from "@/types/content";

/**
 * Image registry. Everything under /images/placeholder is a TEMPORARY stock photo
 * (Unsplash License, source IDs in docs/ASSET_INVENTORY.md) — replace with the
 * bakery's own photographs when supplied.
 */
const ph = (
  file: string,
  alt: string,
  width: number,
  height: number,
): ImageAsset => ({
  src: `/images/placeholder/${file}`,
  alt,
  width,
  height,
  placeholder: true,
});

export const img = {
  heroDark: {
    src: "/images/hero/butterscotch-caramel-cake-dark.png",
    alt: "Butterscotch ice cake glowing on a dark table, caramel dripping down its frosting, crowned with toasted hazelnuts and amber caramel shards",
    width: 1679,
    height: 937,
  },
  hero: {
    src: "/images/hero/butterscotch-caramel-cake-hero.png",
    alt: "Butterscotch ice cake with caramel dripping down pale butterscotch frosting, topped with toasted nuts and amber caramel shards, on a white cake stand",
    width: 1679,
    height: 937,
  },
  blueberry: {
    src: "/images/hero/blueberry-vanilla-cake-hero.png",
    alt: "Vanilla ice cake with piped cream and fresh blueberries, a slice cut to show blueberry compote between the layers",
    width: 1679,
    height: 937,
  },
  mural: {
    src: "/images/craftsmanship/smooth-n-cake-mural.png",
    alt: "The Smooth n' Cake mural: hand-drawn cakes, a stand mixer and the words Handbake with love, Customise it to your liking, Freshly baked every day",
    width: 1254,
    height: 1254,
  },
  butterscotch: ph(
    "butterscotch-glaze-cake.jpg",
    "Round cake with a glossy butterscotch glaze, strawberries and chocolate shards",
    1600,
    936,
  ),
  butterscotchSlice: ph(
    "butterscotch-caramel-slice.jpg",
    "Slice of caramel cake with crunchy praline on a dark slate",
    1600,
    2133,
  ),
  blueberrySlices: ph(
    "blueberry-slices.jpg",
    "Slices of blueberry cream cake on a white plate",
    1600,
    2400,
  ),
  pineapple: ph(
    "pineapple-cream-cake.jpg",
    "Pineapple ice cake with white cream and yellow piped rosettes",
    1600,
    1756,
  ),
  whiteForest: ph(
    "white-forest-cherry-cake.jpg",
    "White cream cake topped with piped swirls and red cherries",
    1600,
    1187,
  ),
  blackForest: ph(
    "black-forest-slice.jpg",
    "Slice of black forest cake with chocolate layers, cream and a cherry",
    1600,
    2400,
  ),
  strawberry: ph(
    "strawberry-cream-slice.jpg",
    "Slice of pink strawberry cream cake on a plate",
    1600,
    2133,
  ),
  chocolate: ph(
    "chocolate-truffle-cake.jpg",
    "Chocolate truffle cake with swirled chocolate frosting",
    1600,
    2000,
  ),
  redVelvet: ph(
    "red-velvet-birthday-cake.jpg",
    "Red velvet birthday cake with cream frosting and a number 40 topper",
    1600,
    1600,
  ),
  weddingRoses: ph(
    "wedding-four-tier-roses.jpg",
    "Four-tier white wedding cake decorated with red roses",
    1600,
    2400,
  ),
  weddingFlorals: ph(
    "wedding-three-tier-florals.jpg",
    "Three-tier white wedding cake with fresh flowers on a wooden stand",
    1600,
    1180,
  ),
  weddingFondant: ph(
    "wedding-white-fondant.jpg",
    "Tall white fondant wedding cake with a floral topper",
    1600,
    2400,
  ),
  weddingBlooms: ph(
    "wedding-ivory-blooms.jpg",
    "Ivory wedding cake covered in cream sugar flowers",
    1600,
    2400,
  ),
  themeCamping: ph(
    "theme-camping-cake.jpg",
    "Chocolate theme cake decorated as a camping scene with tents and trees",
    1600,
    1060,
  ),
  kidsSprinkles: ph(
    "kids-sprinkle-cake.jpg",
    "Bright pink and purple cake covered in rainbow sprinkles",
    1600,
    2400,
  ),
  berryTier: ph(
    "berry-tiered-cake.jpg",
    "Two-tier white cream cake decorated with strawberries and blueberries",
    1600,
    2394,
  ),
  birthdayFloral: ph(
    "birthday-floral-cake.jpg",
    "White birthday cake with Happy Birthday lettering and pink roses",
    1600,
    1067,
  ),
  nakedFig: ph(
    "naked-fig-cake.jpg",
    "Semi-naked cream cake with figs and rosemary held on a plate",
    1600,
    2400,
  ),
  mango: ph(
    "mango-drip-cake.jpg",
    "Cream cake with a golden mango glaze on a gold board",
    1600,
    1072,
  ),
  cherryMinis: ph(
    "cherry-mini-cakes.jpg",
    "Mini cakes with chocolate drip and fresh red currants",
    1600,
    1067,
  ),
  strawberrySponge: ph(
    "strawberry-sponge-cake.jpg",
    "Sponge cake filled with cream and strawberries on a blue cake stand",
    1600,
    2133,
  ),
} satisfies Record<string, ImageAsset>;
