import type { Metadata, Viewport } from "next";
import { Norican, Outfit, Yellowtail } from "next/font/google";
import { siteConfig } from "@/config/site";
import "./globals.css";

const norican = Norican({
  variable: "--font-norican",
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
        url: "/images/hero/butterscotch-cake-dark-wide.png",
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
      className={`${norican.variable} ${outfit.variable} ${yellowtail.variable}`}
    >
      <body className="min-h-full">{children}</body>
    </html>
  );
}
