import type { Metadata, Viewport } from "next";
import { Gloock, Norican, Outfit, Yellowtail } from "next/font/google";
import { siteConfig } from "@/config/site";
import "./globals.css";

const norican = Norican({
  variable: "--font-norican",
  subsets: ["latin"],
  weight: "400",
});

const gloock = Gloock({
  variable: "--font-gloock",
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
        url: "/images/hero/caramel-hazelnut-crunch-cake.png",
        width: 1679,
        height: 937,
      },
    ],
  },
};

export const viewport: Viewport = { themeColor: "#fcf0e4" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${norican.variable} ${gloock.variable} ${outfit.variable} ${yellowtail.variable}`}
    >
      <body className="min-h-full">{children}</body>
    </html>
  );
}
