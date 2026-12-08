import type { GalleryItem } from "@/types/content";
import { img } from "@/data/images";

/** Previous creations. TEMPORARY placeholders — replace with the bakery's real past cakes. */
export const galleryItems: GalleryItem[] = [
  {
    id: "g1",
    title: "Four-tier rose wedding cake",
    category: "Wedding",
    image: img.weddingRoses,
  },
  {
    id: "g2",
    title: "Rainbow sprinkle party cake",
    category: "Birthday",
    image: img.kidsSprinkles,
  },
  {
    id: "g3",
    title: "Camping adventure theme cake",
    category: "Custom",
    image: img.themeCamping,
  },
  {
    id: "g4",
    title: "Butterscotch crunch slice",
    category: "Ice cakes",
    image: img.butterscotchSlice,
  },
  {
    id: "g5",
    title: "Berry crown two-tier",
    category: "Custom",
    image: img.berryTier,
  },
  {
    id: "g6",
    title: "Floral happy birthday cake",
    category: "Birthday",
    image: img.birthdayFloral,
  },
  {
    id: "g7",
    title: "Ivory blooms wedding cake",
    category: "Wedding",
    image: img.weddingBlooms,
  },
  {
    id: "g8",
    title: "Golden mango ice cake",
    category: "Ice cakes",
    image: img.mango,
  },
  {
    id: "g9",
    title: "Fig & rosemary semi-naked cake",
    category: "Custom",
    image: img.nakedFig,
  },
  {
    id: "g10",
    title: "Strawberry sponge celebration",
    category: "Birthday",
    image: img.strawberrySponge,
  },
  {
    id: "g11",
    title: "Garden florals three-tier",
    category: "Wedding",
    image: img.weddingFlorals,
  },
  {
    id: "g12",
    title: "Blueberry cream slices",
    category: "Ice cakes",
    image: img.blueberrySlices,
  },
  {
    id: "g13",
    title: "Cherry drip mini cakes",
    category: "Custom",
    image: img.cherryMinis,
  },
  {
    id: "g14",
    title: "Classic white fondant tiers",
    category: "Wedding",
    image: img.weddingFondant,
  },
];

export const galleryCategories = [
  "All",
  "Ice cakes",
  "Birthday",
  "Wedding",
  "Custom",
] as const;
