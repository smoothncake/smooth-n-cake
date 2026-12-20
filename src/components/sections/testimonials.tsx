"use client";

import { motion, useReducedMotion } from "motion/react";
import { MessageCircleHeart, Quote, Star } from "lucide-react";
import { useSiteContent } from "@/lib/cms/store";
import { SectionHeading } from "@/components/shared/section-heading";
import { cn } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;

const CARD_ACCENTS = [
  "border-t-butterscotch bg-white md:-rotate-[1deg]",
  "border-t-caramel bg-linen md:rotate-[1deg]",
  "border-t-butterscotch bg-linen md:-rotate-[0.75deg]",
  "border-t-caramel bg-white md:rotate-[1deg]",
] as const;

/**
 * Creative bakery note cards for customer reviews (text-only, no images):
 * compact 2x2 grid on mobile to avoid excess scroll, 4-col grid on desktop.
 */
export function Testimonials() {
  const { testimonials } = useSiteContent();
  const reduce = useReducedMotion();

  if (!testimonials.length) return null;

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-title"
      className="bg-vanilla/55 overflow-x-clip px-4 py-12 sm:px-5 md:px-10 md:py-16"
    >
      <div className="mx-auto max-w-[1240px]">
        <SectionHeading
          id="testimonials-title"
          title="Loved by our customers"
          intro="Real WhatsApp reviews from celebrations we've baked for."
        />

        <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {testimonials.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={reduce ? false : { opacity: 0, y: 28, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{
                duration: 0.6,
                delay: idx * 0.08,
                ease: EASE,
              }}
              className={cn(
                "ring-cocoa/10 relative flex flex-col justify-between rounded-[20px] border-t-4 p-3.5 shadow-[0_22px_48px_-32px_rgba(42,26,16,0.36)] ring-1 transition-all duration-500 hover:z-10 hover:-translate-y-1.5 hover:rotate-0 hover:shadow-[0_32px_64px_-28px_rgba(42,26,16,0.45)] sm:rounded-[26px] sm:p-6",
                CARD_ACCENTS[idx % CARD_ACCENTS.length],
              )}
            >
              <div>
                <div className="flex items-center justify-between gap-1.5">
                  <span className="bg-butterscotch/18 text-caramel-deep inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10.5px] font-bold sm:px-2.5 sm:py-1 sm:text-[11.5px]">
                    <Star className="fill-butterscotch text-butterscotch size-3 sm:size-3.5" />
                    {item.rating}.0
                  </span>
                  <span className="bg-vanilla text-caramel grid size-7 place-items-center rounded-full sm:size-9">
                    <Quote className="size-3.5 sm:size-4" aria-hidden />
                  </span>
                </div>

                <blockquote className="text-cocoa mt-3 text-[12.5px] leading-relaxed font-medium sm:mt-4 sm:text-[14.5px]">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
              </div>

              <div className="border-cocoa/10 mt-4 flex flex-col gap-1.5 border-t border-dashed pt-3 sm:mt-6 sm:flex-row sm:items-end sm:justify-between sm:pt-4">
                <div className="min-w-0">
                  <p className="font-sans text-cocoa truncate text-[13px] font-bold sm:text-[15px]">
                    {item.author}
                  </p>
                  {item.occasion && (
                    <p className="text-caramel mt-0.5 truncate text-[11px] font-semibold sm:text-[12px]">
                      {item.occasion}
                    </p>
                  )}
                </div>
                <span
                  title="Verified WhatsApp Review"
                  className="inline-flex w-fit shrink-0 items-center gap-1 rounded-full bg-[#1f9d55]/10 px-2 py-0.5 text-[10px] font-bold text-[#1f9d55] sm:text-[10.5px]"
                >
                  <MessageCircleHeart className="size-3" />
                  Verified
                </span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
