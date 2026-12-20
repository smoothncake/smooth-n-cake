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
 * Creative bakery note cards for customer reviews (text-only, no images)
 * with playful alternating tilt, golden top ribbon & staggered scroll entrances.
 */
export function Testimonials() {
  const { testimonials } = useSiteContent();
  const reduce = useReducedMotion();

  if (!testimonials.length) return null;

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-title"
      className="bg-vanilla/55 overflow-x-clip px-5 py-14 md:px-10 md:py-18"
    >
      <div className="mx-auto max-w-[1240px]">
        <SectionHeading
          id="testimonials-title"
          title="Loved by our customers"
          intro="Real WhatsApp reviews from celebrations we've baked for."
        />

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {testimonials.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={reduce ? false : { opacity: 0, y: 36, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{
                duration: 0.65,
                delay: idx * 0.1,
                ease: EASE,
              }}
              className={cn(
                "ring-cocoa/10 relative flex flex-col justify-between rounded-[26px] border-t-4 p-6 shadow-[0_26px_55px_-34px_rgba(42,26,16,0.38)] ring-1 transition-all duration-500 hover:z-10 hover:-translate-y-2 hover:rotate-0 hover:shadow-[0_36px_70px_-30px_rgba(42,26,16,0.45)]",
                CARD_ACCENTS[idx % CARD_ACCENTS.length],
              )}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="bg-butterscotch/18 text-caramel-deep inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11.5px] font-bold">
                    <Star className="fill-butterscotch text-butterscotch size-3.5" />
                    {item.rating}.0
                  </span>
                  <span className="bg-vanilla text-caramel grid size-9 place-items-center rounded-full">
                    <Quote className="size-4" aria-hidden />
                  </span>
                </div>

                <blockquote className="text-cocoa mt-4 text-[15px] leading-relaxed font-medium">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
              </div>

              <div className="border-cocoa/10 mt-6 flex items-end justify-between gap-2 border-t border-dashed pt-4">
                <div className="min-w-0">
                  <p className="font-sans text-cocoa truncate text-[15px] font-bold">
                    {item.author}
                  </p>
                  {item.occasion && (
                    <p className="text-caramel mt-0.5 text-[12px] font-semibold">
                      {item.occasion}
                    </p>
                  )}
                </div>
                <span
                  title="Verified WhatsApp Review"
                  className="text-[#1f9d55] inline-flex shrink-0 items-center gap-1 rounded-full bg-[#1f9d55]/10 px-2 py-0.5 text-[10.5px] font-bold"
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
