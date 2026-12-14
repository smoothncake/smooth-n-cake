"use client";

import { useSiteContent } from "@/lib/cms/store";
import { ScrollReveal } from "@/components/shared/scroll-reveal";
import { primaryCta } from "@/components/shared/buttons";
import { WhatsAppIcon } from "@/components/shared/social-icons";
import { whatsappConfig } from "@/config/whatsapp";
import { openChat } from "@/lib/chat-events";

/**
 * Rectangular featured showcase placed right below the Cake Gallery:
 * 30% vertical video on the left + 70% title, description, optional pricing & Order CTA on the right.
 */
export function VideoShowcase() {
  const { videoShowcase, contact } = useSiteContent();

  if (!videoShowcase.enabled || !videoShowcase.videoSrc) return null;

  const digits = (contact.whatsappNumber || whatsappConfig.number).replace(
    /\D/g,
    "",
  );

  const structuredMessage = [
    "Hi Smooth n' Cake! I'd like to order this featured cake:",
    "",
    `*Cake:* ${videoShowcase.title}`,
    videoShowcase.description
      ? `*Details:* ${videoShowcase.description}`
      : null,
    videoShowcase.price.trim()
      ? `*Price:* ${videoShowcase.price.trim()}`
      : null,
    "",
    "Please share availability, weight options and delivery details.",
  ]
    .filter((line) => line !== null)
    .join("\n");

  const whatsappUrl = digits
    ? `https://wa.me/${digits}?text=${encodeURIComponent(structuredMessage)}`
    : null;

  return (
    <section
      id="featured-video"
      aria-labelledby="featured-video-title"
      className="bg-sugar px-5 py-16 md:px-10 md:py-24"
    >
      <ScrollReveal className="mx-auto max-w-[1180px]">
        <div className="ring-cocoa/[0.08] grid overflow-hidden rounded-[28px] bg-white shadow-[0_32px_70px_-40px_rgba(42,26,16,0.38)] ring-1 lg:grid-cols-[30%_70%]">
          {/* First 30%: vertical video */}
          <div className="bg-ink relative flex items-center justify-center">
            <video
              src={videoShowcase.videoSrc}
              controls
              playsInline
              muted
              loop
              preload="metadata"
              className="aspect-[9/16] max-h-[540px] w-full object-cover lg:h-full lg:max-h-none"
            />
          </div>

          {/* Remaining 70%: title, description, pricing and Order button */}
          <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-14">
            <span className="bg-vanilla text-caramel w-fit rounded-full px-3.5 py-1 text-[12px] font-bold tracking-wider uppercase">
              Fresh from our kitchen
            </span>
            <h2
              id="featured-video-title"
              className="font-display text-cocoa mt-4 text-[clamp(2rem,4vw,3rem)] leading-[1.08] font-semibold"
            >
              {videoShowcase.title}
            </h2>
            <p className="text-cocoa-soft mt-4 max-w-[38rem] text-[16px] leading-relaxed md:text-[17px]">
              {videoShowcase.description}
            </p>

            {videoShowcase.price.trim() && (
              <div className="mt-6 flex items-baseline gap-2">
                <span className="text-cocoa-soft text-[13px] font-semibold uppercase tracking-wider">
                  Price:
                </span>
                <span className="font-display text-caramel-deep text-[1.65rem] font-bold">
                  {videoShowcase.price.trim()}
                </span>
              </div>
            )}

            <div className="mt-8">
              {whatsappUrl ? (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={primaryCta}
                >
                  <WhatsAppIcon className="size-5" />
                  {videoShowcase.ctaLabel || "Order This Cake"}
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => openChat({ cakeName: videoShowcase.title })}
                  className={primaryCta}
                >
                  {videoShowcase.ctaLabel || "Order This Cake"}
                </button>
              )}
            </div>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
