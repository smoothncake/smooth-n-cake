import type { GalleryItem } from "@/types/content";
import { img } from "@/data/images";

/**
 * Prints on the gallery line, in order. The first two are the bakery's own
 * photos; the rest are TEMPORARY placeholders to replace with real past cakes.
 */
export const galleryItems: GalleryItem[] = [
  {
    id: "g1",
    title: "Butterscotch ice cake",
    category: "Ice cakes",
    caption: "Caramel drip, toasted nuts and amber shards.",
    image: img.hero,
  },
  {
    id: "g2",
    title: "Blueberry ice cake",
    category: "Ice cakes",
    caption: "Vanilla layers with a ribbon of blueberry compote.",
    image: img.blueberry,
  },
  {
    id: "g3",
    title: "Rose wedding tiers",
    category: "Wedding",
    caption: "Four tiers dressed in deep red roses.",
    image: img.weddingRoses,
  },
  {
    id: "g4",
    title: "Butterscotch slice",
    category: "Ice cakes",
    caption: "Crunch on top, cream all the way through.",
    image: img.butterscotchSlice,
  },
  {
    id: "g5",
    title: "Sprinkle party cake",
    category: "Birthday",
    caption: "Bright, playful and made for the kids' table.",
    image: img.kidsSprinkles,
  },
  {
    id: "g6",
    title: "Camping theme cake",
    category: "Custom",
    caption: "Pine trees, a tent and a campfire candle.",
    image: img.themeCamping,
  },
];
