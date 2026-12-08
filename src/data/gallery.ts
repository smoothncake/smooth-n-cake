import type { GalleryItem } from "@/types/content";
import { img } from "@/data/images";

/**
 * Four showcase photos for the gallery mosaic, in mosaic order.
 * TEMPORARY placeholders: replace with the bakery's real past cakes.
 */
export const galleryItems: GalleryItem[] = [
  {
    id: "g1",
    title: "Four-tier rose wedding cake",
    category: "Wedding",
    image: img.weddingRoses,
  },
  {
    id: "g2",
    title: "Butterscotch crunch slice",
    category: "Ice cakes",
    image: img.butterscotchSlice,
  },
  {
    id: "g3",
    title: "Rainbow sprinkle party cake",
    category: "Birthday",
    image: img.kidsSprinkles,
  },
  {
    id: "g4",
    title: "Camping adventure theme cake",
    category: "Custom",
    image: img.themeCamping,
  },
];
