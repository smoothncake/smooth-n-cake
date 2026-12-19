import type { Metadata, Viewport } from "next";
import {
  Lobster_Two,
  Plus_Jakarta_Sans,
  Yellowtail,
} from "next/font/google";
import { siteConfig } from "@/config/site";
import "./globals.css";

const lobsterTwo = Lobster_Two({
  variable: "--font-lobster-two",
  subsets: ["latin"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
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
    default: `${siteConfig.name} — Fresh Cream Cakes & Customised Cakes in Trichy`,
    template: `%s | ${siteConfig.name}`,
  },
  description:
    "Order homemade fresh cream cakes, birthday cakes, wedding cakes & custom theme cakes in Karumandapam, Tiruchirappalli (Trichy). Handbaked fresh daily — order directly on WhatsApp.",
  keywords: [
    "Smooth n' Cake",
    "Smooth n cake",
    "Smooth n Cake Trichy",
    "smoothncake.in",
    "cake shop in Trichy",
    "cake shop in Tiruchirappalli",
    "cake shop in Karumandapam",
    "bakery in Dheeran Nagar",
    "fresh cream cakes in Trichy",
    "homemade cakes in Trichy",
    "customised cakes in Trichy",
    "birthday cake delivery Trichy",
    "wedding cakes Trichy",
    "eggless cakes Trichy",
    "butterscotch fresh cream cake",
    "blueberry fresh cream cake",
    "rasamalai cake",
    "kitkat chocolate truffle cake",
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
    title: `${siteConfig.name} — Fresh Cream Cakes & Customised Cakes in Trichy`,
    description:
      "Homemade fresh cream cakes and customised celebration cakes in Karumandapam, Tiruchirappalli (Trichy). Handbaked fresh every day.",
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
    title: `${siteConfig.name} — Fresh Cream Cakes & Customised Cakes in Trichy`,
    description:
      "Homemade fresh cream cakes and customised cakes in Tiruchirappalli. Order fresh cakes on WhatsApp.",
    images: ["/images/hero/og-cover.jpg"],
  },
};

export const viewport: Viewport = { themeColor: "#fcf0e4" };

const bakeryJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Bakery",
      name: siteConfig.name,
      url: siteConfig.url,
      description: siteConfig.description,
      image: `${siteConfig.url}/images/hero/og-cover.jpg`,
      telephone: "+918098334222",
      priceRange: "₹₹",
      currenciesAccepted: "INR",
      hasMap: siteConfig.contact.mapsUrl,
      areaServed: [
        "Tiruchirappalli",
        "Trichy",
        "Karumandapam",
        "Dheeran Nagar",
        "Vanjinathan Nagar",
      ],
      address: {
        "@type": "PostalAddress",
        streetAddress: "Vanjinathan Nagar, Dheeran Nagar, Karumandapam",
        addressLocality: "Tiruchirappalli",
        addressRegion: "Tamil Nadu",
        postalCode: "620102",
        addressCountry: "IN",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: 10.7948431,
        longitude: 78.657614,
      },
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
            itemOffered: {
              "@type": "MenuItem",
              name: "Premium Chocolate Truffle Cake",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "MenuItem",
              name: "Rasamalai Special Cake",
            },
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
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "Where is Smooth n' Cake located?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Smooth n' Cake is located at Vanjinathan Nagar, Dheeran Nagar, Karumandapam, Tiruchirappalli, Tamil Nadu 620102.",
          },
        },
        {
          "@type": "Question",
          name: "Does Smooth n' Cake offer Home Delivery and Takeaway?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes, we offer both Home Delivery in Tiruchirappalli and Takeaway from our Karumandapam kitchen.",
          },
        },
        {
          "@type": "Question",
          name: "Can I order eggless or customised theme cakes?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes, eggless cakes, heart-shaped cakes, photo cakes, multi-tier wedding cakes, and custom birthday themes can be ordered directly via WhatsApp (+91 80983 34222).",
          },
        },
      ],
    },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${lobsterTwo.variable} ${jakarta.variable} ${yellowtail.variable}`}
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
