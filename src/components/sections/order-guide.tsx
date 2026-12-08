"use client";

import { motion, useReducedMotion } from "motion/react";
import { MessageCircle } from "lucide-react";
import { orderSteps } from "@/data/order-steps";
import { guidedSteps } from "@/lib/chat/guided";
import { siteConfig } from "@/config/site";
import { SectionHeading } from "@/components/shared/section-heading";
import { BrandBadge } from "@/components/shared/brand-badge";
import { primaryCta } from "@/components/shared/buttons";
import { openChat } from "@/lib/chat-events";

const firstQuestion = guidedSteps[0];

/** How to order: open the chat assistant, then a five-step timeline. */
export function OrderGuide() {
  const reduce = useReducedMotion();

  return (
    <section
      id="order"
      aria-labelledby="order-title"
      className="scroll-mt-10 overflow-x-clip px-5 py-20 md:px-10 md:py-28"
    >
      <div className="mx-auto grid max-w-[1180px] gap-14 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading
            id="order-title"
            align="left"
            title="Order your cake"
            intro="Our cake assistant takes your order in about a minute, right here on the page. No forms to fill in."
          />
          <button
            type="button"
            onClick={openChat}
            className={`${primaryCta} mt-8`}
          >
            <MessageCircle className="size-5" />
            Open the chat
          </button>

          {/* Preview of the real first message and question */}
          <div
            aria-hidden
            className="bg-ink mt-10 max-w-[420px] rounded-[28px] p-5 shadow-[0_40px_80px_-46px_rgba(42,26,16,0.7)]"
          >
            <div className="flex items-center gap-3">
              <BrandBadge size={40} />
              <div>
                <p className="text-cream text-[15px] font-bold">
                  {siteConfig.name}
                </p>
                <p className="text-latte text-[12px]">Cake assistant</p>
              </div>
            </div>
            <p className="bg-espresso text-cream mt-4 w-fit max-w-[85%] rounded-2xl rounded-tl-md px-4 py-2.5 text-[14px] leading-snug">
              {firstQuestion.question}
            </p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {firstQuestion.chips?.slice(0, 4).map((c) => (
                <li
                  key={c}
                  className="border-butterscotch/40 text-butterscotch-soft rounded-full border px-3 py-1 text-[12.5px] font-semibold"
                >
                  {c}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <ol className="relative">
          {orderSteps.map((step, i) => (
            <motion.li
              key={step.title}
              initial={reduce ? false : { opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-12% 0px" }}
              transition={{
                duration: 0.55,
                delay: 0.05,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="before:bg-butterscotch/35 relative flex gap-5 pb-6 before:absolute before:top-12 before:bottom-0 before:left-[23px] before:w-[3px] last:pb-0 last:before:hidden"
            >
              <span className="bg-butterscotch text-cocoa ring-sugar relative grid size-12 shrink-0 place-items-center rounded-full text-[17px] font-extrabold shadow-[0_10px_24px_-10px_rgba(234,165,60,0.9)] ring-6">
                {i + 1}
              </span>
              <div className="flex-1 rounded-[24px] bg-white p-5 shadow-[0_24px_50px_-34px_rgba(42,26,16,0.4)] md:p-6">
                <h3 className="font-display text-cocoa text-[1.7rem] leading-tight">
                  {step.title}
                </h3>
                <p className="text-cocoa-soft mt-1.5 text-[15px] leading-relaxed">
                  {step.body}
                </p>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
