import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { ChatLauncher } from "@/components/chat/chat-launcher";
import { FlavourMarquee, Hero } from "@/components/sections/hero";
import { Features } from "@/components/sections/features";
import { Flavours } from "@/components/sections/flavours";
import { CustomCakes } from "@/components/sections/custom-cakes";
import { CustomKinds } from "@/components/sections/custom-kinds";
import { CustomCta } from "@/components/sections/custom-cta";
import { Process } from "@/components/sections/process";
import { Gallery } from "@/components/gallery/gallery";
import { Story } from "@/components/sections/story";
import { OrderGuide } from "@/components/sections/order-guide";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <FlavourMarquee />
        <Features />
        <Flavours />
        <CustomCakes />
        <CustomKinds />
        <CustomCta />
        <Process />
        <Gallery />
        <Story />
        <OrderGuide />
      </main>
      <SiteFooter />
      <ChatLauncher />
    </>
  );
}
