"use client";

import { motion, useReducedMotion } from "motion/react";
import { useSiteContent } from "@/lib/cms/store";
import { SectionHeading } from "@/components/shared/section-heading";
import { primaryCta } from "@/components/shared/buttons";
import { WhatsAppIcon } from "@/components/shared/social-icons";
import { buildDirectCakeOrderUrl } from "@/lib/whatsapp";
import { openChat } from "@/lib/chat-events";

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * 3-video showcase placed right below the Cake Gallery:
 * clean looping vertical videos (no download/timeline) + crisp sans card layout, Price row & direct WhatsApp Order.
 */
export function VideoShowcase() {
  const { videoShowcase, contact } = useSiteContent();
  const reduce = useReducedMotion();

  if (!videoShowcase.enabled) return null;

  const videos =
    videoShowcase.items && videoShowcase.items.length > 0
      ? videoShowcase.items
      : videoShowcase.videoSrc
        ? [
            {
              id: "v1",
              videoSrc: videoShowcase.videoSrc,
              title: videoShowcase.title || "Signature Celebration Cake",
              description: videoShowcase.description,
              price: videoShowcase.price,
              ctaLabel: videoShowcase.ctaLabel || "Order on WhatsApp",
            },
          ]
        : [];

  if (!videos.length) return null;

  return (
    <section
      id="featured-video"
      aria-labelledby="featured-video-title"
      className="bg-vanilla/60 px-5 py-12 md:px-10 md:py-16"
    >
      <div className="mx-auto max-w-[1220px]">
        <SectionHeading
          id="featured-video-title"
          title="Fresh From Our Kitchen"
          intro="Watch our cakes come together and order your favourite directly on WhatsApp."
        />

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {videos.map((item, idx) => {
            const cakeName = item.title.trim() || "Signature Celebration Cake";
            const rawPrice = item.price.trim();
            const displayPrice = rawPrice
              ? rawPrice.replace(/^Starting from\s+/i, "")
              : "Custom quoted";
            const whatsappUrl = buildDirectCakeOrderUrl(
              contact.whatsappNumber,
              {
                name: cakeName,
                price: rawPrice || undefined,
                section: "Featured Video Showcase",
              },
            );

            return (
              <motion.article
                key={item.id || idx}
                initial={reduce ? false : { opacity: 0, y: 28, scale: 0.97 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{
                  duration: 0.65,
                  delay: idx * 0.1,
                  ease: EASE,
                }}
                className="ring-cocoa/10 group flex flex-col overflow-hidden rounded-[24px] bg-white shadow-[0_24px_54px_-32px_rgba(42,26,16,0.34)] ring-1 transition-transform duration-500 hover:-translate-y-1.5"
              >
                {/* Clean vertical video only (no timeline or download controls) */}
                <div className="bg-ink relative aspect-[9/13] w-full overflow-hidden">
                  <video
                    src={item.videoSrc}
                    autoPlay
                    muted
                    loop
                    playsInline
                    disablePictureInPicture
                    controlsList="nodownload noplaybackrate"
                    preload="metadata"
                    className="pointer-events-none h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </div>

                {/* Crisp sans Cake Name, description, balanced Price row & Order CTA */}
                <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                  <div>
                    <h3 className="font-sans text-cocoa text-[1.2rem] leading-snug font-bold tracking-[-0.01em]">
                      {cakeName}
                    </h3>
                    <p className="text-cocoa-soft mt-2 line-clamp-3 text-[13.5px] leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <div className="border-cocoa/10 mt-5 border-t pt-4">
                    <div className="mb-3.5 flex items-center justify-between gap-3">
                      <span className="text-cocoa-soft text-[12.5px] font-medium">
                        Starting Price
                      </span>
                      <span className="text-caramel-deep bg-vanilla/90 rounded-lg px-2.5 py-1 font-sans text-[14.5px] font-bold tabular-nums">
                        {displayPrice}
                      </span>
                    </div>

                    {whatsappUrl ? (
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`${primaryCta} w-full justify-center`}
                      >
                        <WhatsAppIcon className="size-4.5" />
                        {item.ctaLabel || "Order on WhatsApp"}
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => openChat({ cakeName })}
                        className={`${primaryCta} w-full justify-center`}
                      >
                        {item.ctaLabel || "Order This Cake"}
                      </button>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
