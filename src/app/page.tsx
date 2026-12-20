import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { ChatLauncher } from "@/components/chat/chat-launcher";
import { PromoPopup } from "@/components/shared/promo-popup";
import { ScrollProgress } from "@/components/shared/scroll-reveal";
import { Hero } from "@/components/sections/hero";
import { Features } from "@/components/sections/features";
import { Flavours } from "@/components/sections/flavours";
import { CustomCakes } from "@/components/sections/custom-cakes";
import { Gallery } from "@/components/gallery/gallery";
import { VideoShowcase } from "@/components/sections/video-showcase";
import { Story } from "@/components/sections/story";
import { PromiseSection } from "@/components/sections/promise";
import { Testimonials } from "@/components/sections/testimonials";
import { OrderGuide } from "@/components/sections/order-guide";
import { SiteContentProvider } from "@/lib/cms/store";

export default function Home() {
  return (
    <SiteContentProvider>
      <ScrollProgress />
      <SiteHeader />
      <main>
        <Hero />
        <Flavours />
        <Features />
        <CustomCakes />
        <Gallery />
        <VideoShowcase />
        <Story />
        <PromiseSection />
        <Testimonials />
        <OrderGuide />
      </main>
      <SiteFooter />
      <ChatLauncher />
      <PromoPopup />
    </SiteContentProvider>
  );
}
