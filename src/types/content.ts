/** Shared content types. */

export interface ImageAsset {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** true = temporary stock photo (Unsplash License); replace with the bakery's own photo. */
  placeholder?: boolean;
}

export interface Cake {
  slug: string;
  name: string;
  description: string;
  categories: string[];
  occasions: string[];
  image: ImageAsset;
  featured?: boolean;
}

export type GalleryCategory =
  | "Fresh Cream Cakes"
  | "Birthday"
  | "Wedding"
  | "Custom";

export interface GalleryItem {
  id: string;
  title: string;
  category: GalleryCategory;
  /** One short line shown under the title. */
  caption: string;
  image: ImageAsset;
}

export interface Occasion {
  slug: string;
  name: string;
  description: string;
  image?: ImageAsset;
}

export interface ProcessStep {
  title: string;
  description: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  occasion?: string;
  image?: ImageAsset;
}

export interface NavItem {
  label: string;
  href: string;
}
