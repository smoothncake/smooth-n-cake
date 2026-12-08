import type { Cake } from "@/types/content";
import { img } from "@/data/images";

/**
 * Signature ice-cake flavours. Names/descriptions are working copy and the
 * photos are placeholders — replace with the bakery's real menu and photos.
 * Prices intentionally omitted until the owner confirms them.
 */
export const cakes: Cake[] = [
  {
    slug: "butterscotch",
    name: "Butterscotch",
    description:
      "Butterscotch cream, toasted nut crunch and a glossy caramel drip.",
    categories: ["Ice cakes"],
    occasions: [],
    image: img.hero,
    featured: true,
  },
  {
    slug: "blueberry",
    name: "Blueberry",
    description:
      "Vanilla sponge with whipped cream and a ribbon of blueberry compote.",
    categories: ["Ice cakes"],
    occasions: [],
    image: img.blueberry,
    featured: true,
  },
  {
    slug: "pineapple",
    name: "Pineapple",
    description:
      "Light, juicy and a forever favourite, finished with piped rosettes.",
    categories: ["Ice cakes"],
    occasions: [],
    image: img.pineapple,
    featured: true,
  },
  {
    slug: "white-forest",
    name: "White Forest",
    description: "Soft vanilla layers, fresh cream and bright cherries on top.",
    categories: ["Ice cakes"],
    occasions: [],
    image: img.whiteForest,
    featured: true,
  },
  {
    slug: "black-forest",
    name: "Black Forest",
    description:
      "Chocolate sponge, whipped cream and cherries, the classic way.",
    categories: ["Ice cakes"],
    occasions: [],
    image: img.blackForest,
    featured: true,
  },
  {
    slug: "strawberry",
    name: "Strawberry",
    description: "Pink strawberry cream between pillowy vanilla layers.",
    categories: ["Ice cakes"],
    occasions: [],
    image: img.strawberry,
    featured: true,
  },
  {
    slug: "chocolate-truffle",
    name: "Chocolate Truffle",
    description: "Deep, rich chocolate frosting for serious chocolate lovers.",
    categories: ["Ice cakes"],
    occasions: [],
    image: img.chocolate,
    featured: true,
  },
  {
    slug: "red-velvet",
    name: "Red Velvet",
    description: "Velvety cocoa sponge with smooth cream frosting.",
    categories: ["Ice cakes"],
    occasions: [],
    image: img.redVelvet,
    featured: true,
  },
];
