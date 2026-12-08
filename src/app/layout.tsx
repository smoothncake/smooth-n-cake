import type { Metadata, Viewport } from "next";
import { Gloock, Outfit, Yellowtail } from "next/font/google";
import { siteConfig } from "@/config/site";
import "./globals.css";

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
        url: "/images/hero/butterscotch-caramel-cake-hero.png",
        width: 1679,
        height: 937,
      },
    ],
  },
};

export const viewport: Viewport = { themeColor: "#a65a12" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${gloock.variable} ${outfit.variable} ${yellowtail.variable}`}
    >
      <body className="min-h-full">{children}</body>
    </html>
  );
}
