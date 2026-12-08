/** Shared content types. Every image path points to a real photo under /public/images. */

export interface ImageAsset {
  src: string;
  alt: string;
  width: number;
  height: number;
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

export interface GalleryItem {
  id: string;
  title: string;
  occasion?: string;
  category?: string;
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
