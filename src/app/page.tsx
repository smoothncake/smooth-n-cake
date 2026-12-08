import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { ChatLauncher } from "@/components/chat/chat-launcher";
import { Hero } from "@/components/sections/hero";
import { Features } from "@/components/sections/features";
import { Flavours } from "@/components/sections/flavours";
import { CustomCakes } from "@/components/sections/custom-cakes";
import { Gallery } from "@/components/gallery/gallery";
import { Story } from "@/components/sections/story";
import { PromiseSection } from "@/components/sections/promise";
import { OrderGuide } from "@/components/sections/order-guide";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <Flavours />
        <Features />
        <CustomCakes />
        <Gallery />
        <Story />
        <PromiseSection />
        <OrderGuide />
      </main>
      <SiteFooter />
      <ChatLauncher />
    </>
  );
}
