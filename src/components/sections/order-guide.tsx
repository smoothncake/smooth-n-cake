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
    title: "Share quantity & date",
    subtitle: "Step 2 · Weight & timing",
    body: "Tell the assistant how many kg you need and when your celebration is.",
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
    tone: "bg-[#1f9d55] text-white",
  },
];

/** Order your cake: subtle cake backdrop with a compact icon-stepper card. */
export function OrderGuide() {
  const { orderGuide } = useSiteContent();
  const reduce = useReducedMotion();

  return (
    <section
      id="order"
      aria-labelledby="order-title"
      className="bg-toffee/55 relative scroll-mt-10 overflow-hidden px-5 py-12 md:px-10 md:py-16"
    >
      <div className="relative mx-auto grid max-w-[1180px] items-center gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
        <ScrollReveal x={-36} y={0}>
          <SectionHeading
            id="order-title"
            align="left"
            title={orderGuide.title}
            intro={orderGuide.intro}
          />
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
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

        <ScrollReveal x={36} y={0} delay={0.1} className="ring-cocoa/[0.08] rounded-[28px] bg-white/95 p-6 shadow-[0_32px_70px_-40px_rgba(42,26,16,0.42)] ring-1 backdrop-blur-sm sm:p-8">
          <p className="font-display text-cocoa text-[1.45rem] font-semibold">
            How the assistant works
          </p>
          <ol className="relative mt-6 space-y-6 before:bg-cocoa/12 before:absolute before:top-5 before:bottom-5 before:left-[21px] before:w-[2px]">
            {assistantSteps.map((step, i) => (
              <motion.li
                key={step.title}
                initial={reduce ? false : { opacity: 0, x: 14 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-10% 0px" }}
                transition={{
                  duration: 0.45,
                  delay: i * 0.07,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="relative flex items-start gap-4"
              >
                <span
                  className={cn(
                    "relative z-10 grid size-11 shrink-0 place-items-center rounded-full shadow-sm",
                    step.tone,
                  )}
                >
                  <step.icon className="size-5" />
                </span>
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
