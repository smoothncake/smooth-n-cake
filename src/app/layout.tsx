import type { Metadata, Viewport } from "next";
import {
  Playfair_Display,
  Plus_Jakarta_Sans,
  Yellowtail,
} from "next/font/google";
import { siteConfig } from "@/config/site";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const yellowtail = Yellowtail({
  variable: "--font-yellowtail",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} — Homemade Fresh Cream Cakes & Customised Cakes`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [
    "Smooth n' Cake",
    "smoothncake.in",
    "fresh cream cakes",
    "customised cakes",
    "homemade cakes",
    "birthday cakes",
    "wedding cakes",
    "butterscotch fresh cream cake",
    "blueberry fresh cream cake",
    "rasamalai cake",
    "theme cakes",
  ],
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    url: siteConfig.url,
    siteName: siteConfig.name,
    locale: "en_IN",
    title: `${siteConfig.name} — Homemade Fresh Cream Cakes & Customised Cakes`,
    description: siteConfig.description,
    images: [
      {
        url: "/images/hero/og-cover.jpg",
        width: 1200,
        height: 630,
        alt: "Smooth n' Cake caramel hazelnut crunch cake",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} — Homemade Fresh Cream Cakes & Customised Cakes`,
    description: siteConfig.description,
    images: ["/images/hero/og-cover.jpg"],
  },
};

export const viewport: Viewport = { themeColor: "#fcf0e4" };

const bakeryJsonLd = {
  "@context": "https://schema.org",
  "@type": "Bakery",
  name: siteConfig.name,
  url: siteConfig.url,
  description: siteConfig.description,
  image: `${siteConfig.url}/images/hero/og-cover.jpg`,
  telephone: "+918098334222",
  servesCuisine: [
    "Fresh Cream Cakes",
    "Customised Cakes",
    "Chocolate Cakes",
    "Desserts",
  ],
  sameAs: [siteConfig.social.instagram].filter(Boolean),
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Smooth n' Cake Menu",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "MenuItem",
          name: "Butter Scotch Fresh Cream Cake",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "MenuItem",
          name: "Blueberry Fresh Cream Cake",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "MenuItem",
          name: "Caramel Delight Fresh Cream Cake",
        },
      },
      {
        "@type": "Offer",
        itemOffered: { "@type": "MenuItem", name: "Rasamalai Special Cake" },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "MenuItem",
          name: "Customised Wedding & Birthday Cakes",
        },
      },
    ],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${jakarta.variable} ${yellowtail.variable}`}
    >
      <body className="min-h-full">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(bakeryJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
