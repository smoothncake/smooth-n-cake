"use client";

import { useEffect, useId, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { occasions } from "@/data/occasions";
import {
  buildEnquiryMessage,
  buildWhatsAppUrl,
  type EnquiryDetails,
} from "@/lib/whatsapp";
import { OCCASION_EVENT } from "@/lib/enquiry-events";
import { cn } from "@/lib/utils";

const servingOptions = ["Up to 10", "10–20", "20–40", "40+"];

const fieldClass =
  "w-full border-0 border-b border-espresso/25 bg-transparent px-0 py-3 text-[17px] text-espresso placeholder:text-cocoa/60 focus:border-champagne focus:ring-0 focus:outline-none";

function Chip({
  active,
  children,
  onClick,
}: {
  active: boolean;
  children: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cn(
        "min-h-11 rounded-full border px-4 text-[14px] transition-colors duration-300",
        active
          ? "border-espresso bg-espresso text-ivory"
          : "border-espresso/25 text-espresso hover:border-espresso/60",
      )}
    >
      {children}
    </button>
  );
}

export function Enquiry() {
  const id = useId();
  const [details, setDetails] = useState<EnquiryDetails>({});
  const set = (patch: Partial<EnquiryDetails>) =>
    setDetails((d) => ({ ...d, ...patch }));
  const url = buildWhatsAppUrl(details);
  const message = buildEnquiryMessage(details);

  useEffect(() => {
    const onSelect = (e: Event) =>
      set({ occasion: (e as CustomEvent<string>).detail });
    window.addEventListener(OCCASION_EVENT, onSelect);
    return () => window.removeEventListener(OCCASION_EVENT, onSelect);
  }, []);

  return (
    <section
      id="enquire"
      aria-labelledby="enquire-title"
      className="bg-ivory scroll-mt-16 px-5 pt-16 pb-28 md:px-10 md:pt-20 md:pb-40"
    >
      <div className="mx-auto grid max-w-[1320px] gap-16 lg:grid-cols-[7fr_5fr] lg:gap-24">
        <div>
          <h2
            id="enquire-title"
            className="font-display text-espresso text-[clamp(2.3rem,4.6vw,4rem)] leading-[1.02] font-light tracking-[-0.02em]"
          >
            Let&rsquo;s design your cake
          </h2>
          <p className="text-cocoa mt-6 max-w-[30rem] text-[17px] leading-relaxed">
            Fill in what you know — everything is optional. We&rsquo;ll turn it
            into a WhatsApp message you can send in one tap.
          </p>

          <form
            className="mt-12 space-y-10"
            onSubmit={(e) => e.preventDefault()}
          >
            <fieldset>
              <legend className="font-display text-espresso text-xl">
                What are we celebrating?
              </legend>
              <div className="mt-4 flex flex-wrap gap-2.5">
                {occasions.map((o) => (
                  <Chip
                    key={o.slug}
                    active={details.occasion === o.name}
                    onClick={() =>
                      set({
                        occasion:
                          details.occasion === o.name ? undefined : o.name,
                      })
                    }
                  >
                    {o.name}
                  </Chip>
                ))}
              </div>
            </fieldset>

            <fieldset>
              <legend className="font-display text-espresso text-xl">
                How many guests?
              </legend>
              <div className="mt-4 flex flex-wrap gap-2.5">
                {servingOptions.map((s) => (
                  <Chip
                    key={s}
                    active={details.servings === s}
                    onClick={() =>
                      set({ servings: details.servings === s ? undefined : s })
                    }
                  >
                    {s}
                  </Chip>
                ))}
              </div>
            </fieldset>

            <div className="grid gap-10 sm:grid-cols-2">
              <label className="block" htmlFor={`${id}-date`}>
                <span className="font-display text-espresso text-xl">
                  Date needed
                </span>
                <input
                  id={`${id}-date`}
                  type="date"
                  className={fieldClass}
                  onChange={(e) => set({ date: e.target.value || undefined })}
                />
              </label>
              <label className="block" htmlFor={`${id}-cake`}>
                <span className="font-display text-espresso text-xl">
                  Flavour or style
                </span>
                <input
                  id={`${id}-cake`}
                  type="text"
                  placeholder="e.g. vanilla & blueberry"
                  className={fieldClass}
                  onChange={(e) =>
                    set({ cakeName: e.target.value || undefined })
                  }
                />
              </label>
            </div>

            <label className="block" htmlFor={`${id}-notes`}>
              <span className="font-display text-espresso text-xl">
                Anything else?
              </span>
              <textarea
                id={`${id}-notes`}
                rows={3}
                placeholder="Colours, theme, message on the cake, dietary needs…"
                className={cn(fieldClass, "resize-none")}
                onChange={(e) => set({ notes: e.target.value || undefined })}
              />
            </label>
          </form>
        </div>

        {/* Live order card */}
        <div className="lg:sticky lg:top-28 lg:self-start">
          <div className="bg-blush relative rounded-[2px] p-8 md:p-10">
            <span
              aria-hidden
              className="border-champagne/60 pointer-events-none absolute inset-3 rounded-[1px] border"
            />
            <p className="font-script text-espresso text-[2.1rem] leading-none">
              Your order note
            </p>
            <div
              aria-live="polite"
              className="font-display text-espresso mt-6 min-h-[12rem] text-[17px] leading-[1.7] whitespace-pre-line"
            >
              <AnimatePresence mode="popLayout" initial={false}>
                {message.split("\n").map((line) => (
                  <motion.span
                    key={line}
                    layout
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.35 }}
                    className="block"
                  >
                    {line}
                  </motion.span>
                ))}
              </AnimatePresence>
            </div>
            <div className="relative mt-8">
              {url ? (
                <a
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-espresso text-ivory inline-flex min-h-12 w-full items-center justify-center rounded-full px-7 text-[15px] font-medium transition-colors duration-300 hover:bg-[#2f2522]"
                >
                  Send on WhatsApp
                </a>
              ) : (
                <p className="text-cocoa text-[14px] leading-relaxed">
                  WhatsApp ordering opens soon. The number hasn&rsquo;t been
                  added to the site yet.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
