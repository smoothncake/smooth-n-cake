export interface CmsFeatureItem {
  title: string;
  body: string;
}

export interface CmsCakeItem {
  slug: string;
  name: string;
  category: string;
  description: string;
  price?: string;
  imageSrc: string;
  imageAlt: string;
  featured: boolean;
}

export interface CmsCustomCakeItem {
  name: string;
  occasion: string;
  blurb: string;
  imageSrc: string;
  imageAlt: string;
}

export interface CmsGalleryItem {
  id: string;
  title: string;
  category: string;
  caption: string;
  imageSrc: string;
  imageAlt: string;
}

export interface CmsTestimonial {
  id: string;
  author: string;
  occasion: string;
  quote: string;
  rating: number;
}

export interface CmsPopupAd {
  enabled: boolean;
  badge: string;
  title: string;
  body: string;
  imageSrc: string;
  ctaText: string;
  ctaAction: "chat" | "whatsapp" | "flavours";
}

export interface CmsVideoItem {
  id: string;
  videoSrc: string;
  title: string;
  description: string;
  price: string;
  ctaLabel: string;
}

export interface CmsVideoShowcase {
  enabled: boolean;
  videoSrc: string;
  title: string;
  description: string;
  price: string;
  ctaLabel: string;
  items?: CmsVideoItem[];
}

export interface CmsSiteContent {
  hero: {
    line1: string;
    line2: string;
    subtitle: string;
    ctaLabel: string;
    imageSrc: string;
  };
  flavoursHeading: string;
  features: {
    title: string;
    items: CmsFeatureItem[];
  };
  customCakes: {
    title: string;
    intro: string;
    items: CmsCustomCakeItem[];
  };
  gallery: {
    title: string;
    items: CmsGalleryItem[];
  };
  story: {
    title: string;
    body: string;
    imageSrc: string;
  };
  promise: {
    title: string;
    intro: string;
    items: CmsFeatureItem[];
  };
  orderGuide: {
    title: string;
    intro: string;
    ctaLabel: string;
  };
  contact: {
    tagline: string;
    address: string;
    phone: string;
    email: string;
    instagram: string;
    whatsappNumber: string;
  };
  cakes: CmsCakeItem[];
  testimonials: CmsTestimonial[];
  popup: CmsPopupAd;
  videoShowcase: CmsVideoShowcase;
}
