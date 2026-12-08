import type { Metadata, Viewport } from "next";
import { Caprasimo, Outfit, Yellowtail } from "next/font/google";
import { siteConfig } from "@/config/site";
import "./globals.css";

const caprasimo = Caprasimo({
  variable: "--font-caprasimo",
  subsets: ["latin"],
  weight: "400",
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

const yellowtail = Yellowtail({
  variable: "--font-yellowtail",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} — Homemade custom cakes`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  openGraph: {
    title: siteConfig.name,
    description: siteConfig.description,
    images: [
      {
        url: "/images/hero/butterscotch-caramel-cake-dark.png",
        width: 1679,
        height: 937,
      },
    ],
  },
};

export const viewport: Viewport = { themeColor: "#0d0907" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${caprasimo.variable} ${outfit.variable} ${yellowtail.variable}`}
    >
      <body className="min-h-full">{children}</body>
    </html>
  );
}
