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
  hero: {
    src: "/images/hero/butterscotch-caramel-cake-hero.png",
    alt: "Butterscotch ice cake with caramel dripping down pale butterscotch frosting, topped with toasted nuts and amber caramel shards, on a white cake stand",
    width: 1679,
    height: 937,
  },
  heroCaramel: {
    src: "/images/hero/caramel-hazelnut-crunch-cake.png",
    alt: "Caramel hazelnut crunch cake with a glossy caramel drip, toasted hazelnuts and amber caramel shards on a cream plate",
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
  butterscotchSlice: ph(
    "butterscotch-caramel-slice.jpg",
    "Slice of caramel cake with crunchy praline on a dark slate",
    1600,
    2133,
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
  creamyVanilla: ph(
    "creamy-vanilla-cake.jpg",
    "Creamy vanilla cake with white chocolate flakes",
    1280,
    720,
  ),
  mango: ph(
    "mango-cake.jpg",
    "Mango cream cake with fresh mango filling",
    1280,
    960,
  ),
  blackCurrant: ph(
    "black-currant-cake.jpg",
    "Black currant cake with berry glaze and chocolate chips",
    1280,
    964,
  ),
  tripleLayer: ph(
    "triple-layer-cake.jpg",
    "Triple layer berry cake with strawberry, black currant and rose",
    1280,
    808,
  ),
  oreoChocolate: ph(
    "oreo-chocolate-cake.jpg",
    "Oreo chocolate truffle cake topped with Oreo cookies",
    1280,
    1707,
  ),
  chocolateAlmond: ph(
    "chocolate-almond-cake.jpg",
    "Rich chocolate truffle cake finished with roasted almonds",
    1280,
    964,
  ),
  irishCoffee: ph(
    "irish-coffee-cake.jpg",
    "Irish coffee cake layered with coffee cream and chocolate flakes",
    1280,
    964,
  ),
  rasamalai: ph(
    "rasamalai-cake.jpg",
    "Rasamalai fusion cake topped with pistachios, almonds and saffron cream",
    1280,
    960,
  ),
  gulabJamun: ph(
    "gulab-jamun-cake.jpg",
    "Gulab jamun cake layered with almond, pista and nuts",
    1280,
    2844,
  ),
  freshFruit: ph(
    "fresh-fruit-cake.jpg",
    "Fresh fruit cocktail cake topped with seasonal fruits",
    1280,
    853,
  ),
  rainbow: ph(
    "rainbow-cake.jpg",
    "Colourful rainbow layer cake with mixed fruit fillings",
    1280,
    1700,
  ),
  italianDryFruit: ph(
    "italian-dry-fruit-cake.jpg",
    "Italian cream cake with dry fruits and roasted nuts",
    1280,
    960,
  ),
  whiteChocolateTruffle: ph(
    "white-chocolate-truffle-cake.jpg",
    "Smooth white chocolate truffle cake",
    1280,
    1920,
  ),
  vancho: ph(
    "vancho-cake.jpg",
    "Vancho cake combining vanilla and chocolate layers with choco chips",
    1280,
    1600,
  ),
  chocolateBrownie: ph(
    "chocolate-brownie-cake.jpg",
    "Rich, fudgy chocolate brownie cake",
    1280,
    960,
  ),
  chocolateButterscotch: ph(
    "chocolate-butterscotch-cake.jpg",
    "Chocolate butterscotch cake with truffle crush and caramelised nuts",
    1280,
    848,
  ),
  gallery01: {
    src: "/images/gallery/cake-01.webp",
    alt: "Custom celebration cake from Smooth n' Cake",
    width: 1440,
    height: 1440,
  },
  gallery02: {
    src: "/images/gallery/cake-02.webp",
    alt: "Handcrafted birthday cake from Smooth n' Cake",
    width: 1440,
    height: 1440,
  },
  gallery03: {
    src: "/images/gallery/cake-03.webp",
    alt: "Custom themed cake from Smooth n' Cake",
    width: 1440,
    height: 1440,
  },
  gallery04: {
    src: "/images/gallery/cake-04.webp",
    alt: "Freshly baked ice cake from Smooth n' Cake",
    width: 1440,
    height: 1440,
  },
  gallery05: {
    src: "/images/gallery/cake-05.webp",
    alt: "Decorated celebration cake from Smooth n' Cake",
    width: 1440,
    height: 1440,
  },
  gallery06: {
    src: "/images/gallery/cake-06.webp",
    alt: "Customised cake creation from Smooth n' Cake",
    width: 1440,
    height: 1440,
  },
  gallery07: {
    src: "/images/gallery/cake-07.webp",
    alt: "Signature cake from Smooth n' Cake kitchen",
    width: 1440,
    height: 1440,
  },
  gallery08: {
    src: "/images/gallery/cake-08.webp",
    alt: "Party cake crafted by Smooth n' Cake",
    width: 1440,
    height: 1440,
  },
  gallery09: {
    src: "/images/gallery/cake-09.webp",
    alt: "Special occasion cake from Smooth n' Cake",
    width: 1440,
    height: 1440,
  },
  gallery10: {
    src: "/images/gallery/cake-10.webp",
    alt: "Custom cream cake from Smooth n' Cake",
    width: 1440,
    height: 1440,
  },
  gallery11: {
    src: "/images/gallery/cake-11.webp",
    alt: "Homemade celebration cake from Smooth n' Cake",
    width: 1440,
    height: 1440,
  },
  gallery12: {
    src: "/images/gallery/cake-12.webp",
    alt: "Artisan cake from Smooth n' Cake",
    width: 1440,
    height: 1440,
  },
} satisfies Record<string, ImageAsset>;
