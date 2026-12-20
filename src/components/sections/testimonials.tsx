"use client";

import { motion, useReducedMotion } from "motion/react";
import { Quote, Star } from "lucide-react";
import { useSiteContent } from "@/lib/cms/store";
import { SectionHeading } from "@/components/shared/section-heading";

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Customer testimonials placed above the Order Guide with staggered scroll entrances.
 */
export function Testimonials() {
  const { testimonials } = useSiteContent();
  const reduce = useReducedMotion();

  if (!testimonials.length) return null;

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-title"
      className="bg-vanilla/50 px-5 py-12 md:px-10 md:py-16"
    >
      <div className="mx-auto max-w-[1240px]">
        <SectionHeading
          id="testimonials-title"
          title="Loved by our customers"
          intro="Real WhatsApp reviews from celebrations we've baked for."
        />

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {testimonials.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={reduce ? false : { opacity: 0, y: 30, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{
                duration: 0.6,
                delay: idx * 0.08,
                ease: EASE,
              }}
              className="ring-cocoa/[0.08] flex flex-col justify-between rounded-[24px] bg-white p-6 shadow-[0_24px_50px_-34px_rgba(42,26,16,0.35)] ring-1 transition-transform duration-300 hover:-translate-y-1.5"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div
                    className="text-butterscotch flex gap-1"
                    aria-label={`${item.rating} out of 5 stars`}
                  >
                    {Array.from({
                      length: Math.max(1, Math.min(5, item.rating)),
                    }).map((_, i) => (
                      <Star key={i} className="size-4 fill-current" />
                    ))}
                  </div>
                  <Quote className="text-caramel/25 size-5" aria-hidden />
                </div>
                <blockquote className="text-cocoa mt-4 text-[14.5px] leading-relaxed">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
              </div>
              <div className="border-cocoa/10 mt-5 border-t pt-3.5">
                <p className="font-sans text-cocoa text-[15px] font-bold">
                  {item.author}
                </p>
                {item.occasion && (
                  <p className="text-caramel mt-0.5 text-[12px] font-semibold">
                    {item.occasion}
                  </p>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
