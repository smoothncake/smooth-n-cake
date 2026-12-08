"use client";

import { Star } from "lucide-react";
import { useSiteContent } from "@/lib/cms/store";
import { SectionHeading } from "@/components/shared/section-heading";
import { ScrollReveal } from "@/components/shared/scroll-reveal";

/**
 * Customer testimonials placed above the Order Guide.
 * Hidden automatically until the owner adds at least one testimonial in /admin.
 */
export function Testimonials() {
  const { testimonials } = useSiteContent();

  if (!testimonials.length) return null;

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-title"
      className="bg-vanilla/50 px-5 py-20 md:px-10 md:py-24"
    >
      <ScrollReveal className="mx-auto max-w-[1240px]">
        <SectionHeading
          id="testimonials-title"
          title="Loved by our customers"
          intro="Real words from celebrations we've baked for."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((item) => (
            <article
              key={item.id}
              className="ring-cocoa/[0.06] flex flex-col justify-between rounded-[24px] bg-white p-6 shadow-[0_24px_50px_-34px_rgba(42,26,16,0.35)] ring-1"
            >
              <div>
                <div
                  className="text-butterscotch flex gap-1"
                  aria-label={`${item.rating} out of 5 stars`}
                >
                  {Array.from({ length: Math.max(1, Math.min(5, item.rating)) }).map(
                    (_, i) => (
                      <Star key={i} className="size-4 fill-current" />
                    ),
                  )}
                </div>
                <blockquote className="text-cocoa mt-4 text-[15.5px] leading-relaxed">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
              </div>
              <div className="border-cocoa/10 mt-5 border-t pt-4">
                <p className="font-display text-cocoa text-[1.2rem] font-semibold">
                  {item.author}
                </p>
                {item.occasion && (
                  <p className="text-caramel text-[12.5px] font-semibold">
                    {item.occasion}
                  </p>
                )}
              </div>
            </article>
          ))}
        </div>
      </ScrollReveal>
    </section>
  );
}
