"use client";

import { motion, useReducedMotion } from "motion/react";
import {
  Cake,
  CalendarClock,
  MapPin,
  MessageCircle,
  Palette,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { useSiteContent } from "@/lib/cms/store";
import { SectionHeading } from "@/components/shared/section-heading";
import { ScrollReveal } from "@/components/shared/scroll-reveal";
import { primaryCta } from "@/components/shared/buttons";
import { WhatsAppIcon } from "@/components/shared/social-icons";
import { openChat } from "@/lib/chat-events";
import { cn } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;

const assistantSteps = [
  {
    icon: Cake,
    title: "Pick your cake",
    subtitle: "Step 1 · Flavour or occasion",
    body: "Click any Order button or start a chat with what you have in mind.",
    tone: "bg-cocoa text-cream",
  },
  {
    icon: CalendarClock,
    title: "Share size, date & delivery",
    subtitle: "Step 2 · Delivery or Takeaway",
    body: "Tell the assistant weight, date, and choose Home Delivery or Takeaway.",
    tone: "bg-cocoa text-cream",
  },
  {
    icon: Palette,
    title: "Customise it your way",
    subtitle: "Step 3 · Personal touches",
    body: "Choose eggless, heart shape, photo cake, colours, or a message on top.",
    tone: "bg-butterscotch text-ink ring-4 ring-butterscotch/25",
  },
  {
    icon: WhatsAppIcon,
    title: "Send on WhatsApp",
    subtitle: "Step 4 · Ready-to-send draft",
    body: "Your assistant drafts the complete order message—tap once to send it.",
    tone: "bg-[#1f9d55] text-white ring-4 ring-[#1f9d55]/20",
  },
];

/** Order your cake: animated vertical progress stepper & Google Maps direction badge. */
export function OrderGuide() {
  const { orderGuide } = useSiteContent();
  const reduce = useReducedMotion();

  return (
    <section
      id="order"
      aria-labelledby="order-title"
      className="bg-toffee/55 relative scroll-mt-10 overflow-hidden px-5 py-12 md:px-10 md:py-16"
    >
      <div className="relative mx-auto grid max-w-[1180px] items-center gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
        <ScrollReveal x={-32} y={0}>
          <SectionHeading
            id="order-title"
            align="left"
            title={orderGuide.title}
            intro={orderGuide.intro}
          />
          <div className="mt-7 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={() => openChat()}
              className={primaryCta}
            >
              <MessageCircle className="size-5" />
              {orderGuide.ctaLabel}
            </button>

            <a
              href={siteConfig.contact.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open bakery location in Google Maps"
              className="border-cocoa/15 text-cocoa hover:border-caramel hover:text-caramel inline-flex min-h-12 items-center gap-2 rounded-full border bg-white/85 px-5 text-[14.5px] font-semibold transition-colors"
            >
              <MapPin className="text-caramel size-4.5 shrink-0" />
              <span>Karumandapam, Trichy</span>
            </a>
          </div>
        </ScrollReveal>

        <ScrollReveal
          x={32}
          y={0}
          delay={0.08}
          className="ring-cocoa/[0.08] rounded-[28px] bg-white/95 p-6 shadow-[0_32px_70px_-40px_rgba(42,26,16,0.42)] ring-1 backdrop-blur-sm sm:p-8"
        >
          <p className="font-display text-cocoa text-[1.45rem] font-semibold">
            How the assistant works
          </p>
          <ol className="relative mt-6 space-y-5">
            {/* Animated golden connector line between steps */}
            <span
              aria-hidden
              className="bg-cocoa/10 absolute top-5 bottom-5 left-[21px] w-[2px] overflow-hidden"
            >
              <motion.span
                initial={reduce ? false : { scaleY: 0 }}
                whileInView={{ scaleY: 1 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 1.0, ease: EASE }}
                style={{ transformOrigin: "top" }}
                className="from-cocoa via-butterscotch block h-full w-full bg-gradient-to-b to-[#1f9d55]"
              />
            </span>

            {assistantSteps.map((step, i) => (
              <motion.li
                key={step.title}
                initial={
                  reduce ? false : { opacity: 0, x: 24, scale: 0.96 }
                }
                whileInView={{ opacity: 1, x: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.55,
                  delay: i * 0.14,
                  ease: EASE,
                }}
                className="hover:bg-sugar/85 group relative -mx-2 flex items-start gap-4 rounded-2xl p-2 transition-all duration-300 hover:translate-x-1"
              >
                <motion.span
                  initial={reduce ? false : { scale: 0.65, rotate: -10 }}
                  whileInView={{ scale: 1, rotate: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.5,
                    delay: i * 0.14 + 0.08,
                    type: "spring",
                    stiffness: 240,
                    damping: 18,
                  }}
                  className={cn(
                    "relative z-10 grid size-11 shrink-0 place-items-center rounded-full shadow-sm transition-transform duration-300 group-hover:scale-110",
                    step.tone,
                  )}
                >
                  <step.icon className="size-5" />
                </motion.span>
                <div className="min-w-0 pt-0.5">
                  <div className="flex flex-wrap items-baseline gap-x-2.5">
                    <h3 className="text-cocoa text-[15.5px] font-bold">
                      {step.title}
                    </h3>
                    <span className="text-caramel text-[12px] font-semibold">
                      {step.subtitle}
                    </span>
                  </div>
                  <p className="text-cocoa-soft mt-0.5 text-[14px] leading-relaxed">
                    {step.body}
                  </p>
                </div>
              </motion.li>
            ))}
          </ol>
        </ScrollReveal>
      </div>
    </section>
  );
}
