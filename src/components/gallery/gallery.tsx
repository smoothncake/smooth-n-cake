"use client";

import { useState } from "react";
import { useSiteContent } from "@/lib/cms/store";
import { SectionHeading } from "@/components/shared/section-heading";
import { ScrollDepth, ScrollReveal } from "@/components/shared/scroll-reveal";
import { WhatsAppIcon } from "@/components/shared/social-icons";
import { heroCta } from "@/components/shared/buttons";
import { buildDirectCakeOrderUrl } from "@/lib/whatsapp";
import { openChat } from "@/lib/chat-events";
import PolaroidLineCarousel, {
  type Slide,
} from "@/components/ui/polaroid-line-carousel";

/** Past cakes as instant photos pegged to a line; each orders directly on WhatsApp. */
export function Gallery() {
  const { gallery, contact } = useSiteContent();
  const [active, setActive] = useState(0);
  const items = gallery.items;
  const current = items[active] ?? items[0];

  const slides: Slide[] = items.map((g) => ({
    image: g.imageSrc,
    alt: g.imageAlt || g.title,
    title: g.title,
    caption: g.caption,
  }));

  if (!slides.length) return null;

  const directWhatsappUrl = current
    ? buildDirectCakeOrderUrl(contact.whatsappNumber, {
        name: current.title,
        category: current.category,
        section: "Our Cake Gallery",
      })
    : null;

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-title"
      className="bg-toffee relative flex scroll-mt-0 flex-col justify-center overflow-hidden py-12 md:py-16"
    >
      <ScrollReveal className="w-full">
        <SectionHeading
          id="gallery-title"
          title={gallery.title}
          className="px-5"
        />
        <ScrollDepth>
          <PolaroidLineCarousel
            key={slides.map((s) => s.image).join("|")}
            slides={slides}
            height="clamp(400px, 52svh, 540px)"
            cardWidth={270}
            sag={36}
            autoplay={5000}
            string="var(--color-caramel)"
            background="transparent"
            ink="var(--color-cocoa)"
            onChange={setActive}
            ariaLabel="Cake gallery"
            className="-mt-3"
            style={{
              ["--pl-display-font" as string]: "var(--font-display)",
              ["--pl-ui-font" as string]: "var(--font-sans)",
            }}
          />
        </ScrollDepth>
        <div className="flex justify-center px-5 pt-2">
          {directWhatsappUrl ? (
            <a
              href={directWhatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={heroCta}
            >
              <WhatsAppIcon className="size-5" />
              Order {current?.title || "this cake"}
            </a>
          ) : (
            <button
              type="button"
              onClick={() => openChat({ cakeName: current?.title })}
              className={heroCta}
            >
              Order a cake like this
            </button>
          )}
        </div>
      </ScrollReveal>
    </section>
  );
}
