import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { ScrollProgress } from "@/components/shared/scroll-progress";
import { Hero } from "@/components/sections/hero";
import { Manifesto } from "@/components/sections/manifesto";
import { Occasions } from "@/components/sections/occasions";
import { Process } from "@/components/sections/process";
import { Craft } from "@/components/sections/craft";
import { Enquiry } from "@/components/sections/enquiry";

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <SiteHeader />
      <main>
        <Hero />
        <Manifesto />
        <Occasions />
        <Process />
        <Craft />
        <Enquiry />
      </main>
      <SiteFooter />
    </>
  );
}
