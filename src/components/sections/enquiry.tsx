"use client";

import { useEffect, useId, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { cakes } from "@/data/cakes";
import {
  buildEnquiryMessage,
  buildWhatsAppUrl,
  type EnquiryDetails,
} from "@/lib/whatsapp";
import { PREFILL_EVENT } from "@/lib/enquiry-events";
import { BrandBadge } from "@/components/shared/brand-badge";
import { SectionHeading } from "@/components/shared/section-heading";
import { WhatsAppIcon } from "@/components/shared/social-icons";
import { Smudge, blend } from "@/components/shared/edges";
import { cn } from "@/lib/utils";

const occasionOptions = [
  "Birthday",
  "Wedding",
  "Anniversary",
  "Kids' party",
  "Theme party",
  "Other",
];
const flavourOptions = [
  ...cakes.map((c) => `${c.name} ice cake`),
  "Customised cake",
];
const servingOptions = ["Up to 10", "10–20", "20–40", "40+"];

const fieldClass =
  "mt-2 w-full rounded-2xl border-2 border-transparent bg-white px-4 py-3.5 text-[16px] text-cocoa placeholder:text-cocoa-soft/60 transition-colors focus:border-caramel focus:outline-none";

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
        "min-h-11 rounded-full border-2 px-4 text-[14px] font-bold transition-all duration-300",
        active
          ? "border-caramel bg-caramel text-cream"
          : "text-cocoa hover:border-caramel/40 border-transparent bg-white",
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
  const toggle = (key: "occasion" | "cakeName" | "servings", value: string) =>
    setDetails((d) => ({ ...d, [key]: d[key] === value ? undefined : value }));
  const url = buildWhatsAppUrl(details);
  const message = buildEnquiryMessage(details);

  useEffect(() => {
    const onPrefill = (e: Event) =>
      set((e as CustomEvent<Partial<EnquiryDetails>>).detail);
    window.addEventListener(PREFILL_EVENT, onPrefill);
    return () => window.removeEventListener(PREFILL_EVENT, onPrefill);
  }, []);

  return (
    <section
      id="order"
      aria-labelledby="order-title"
      className="relative scroll-mt-10 overflow-hidden pt-24 pb-40 md:pt-32 md:pb-52"
      style={{ background: blend.creamHoney }}
    >
      <Smudge
        color="rgba(166,90,18,0.09)"
        className="top-1/4 -left-48 size-[620px]"
      />

      <div className="mx-auto max-w-[1240px] px-5 md:px-10">
        <SectionHeading
          id="order-title"
          kicker="Let's bake something"
          title="Order your cake"
          intro="Pick what you know. We'll turn it into a WhatsApp message you can send in one tap."
        />

        <div className="mt-14 grid gap-10 lg:grid-cols-[1.25fr_1fr] lg:gap-14">
          <form
            className="bg-custard/70 space-y-9 rounded-[32px] p-6 md:p-10"
            onSubmit={(e) => e.preventDefault()}
          >
            <fieldset>
              <legend className="font-display text-cocoa text-[1.45rem]">
                What are we celebrating?
              </legend>
              <div className="mt-4 flex flex-wrap gap-2.5">
                {occasionOptions.map((o) => (
                  <Chip
                    key={o}
                    active={details.occasion === o}
                    onClick={() => toggle("occasion", o)}
                  >
                    {o}
                  </Chip>
                ))}
              </div>
            </fieldset>

            <fieldset>
              <legend className="font-display text-cocoa text-[1.45rem]">
                Choose a flavour
              </legend>
              <div className="mt-4 flex flex-wrap gap-2.5">
                {flavourOptions.map((f) => (
                  <Chip
                    key={f}
                    active={details.cakeName === f}
                    onClick={() => toggle("cakeName", f)}
                  >
                    {f.replace(" ice cake", "")}
                  </Chip>
                ))}
              </div>
            </fieldset>

            <fieldset>
              <legend className="font-display text-cocoa text-[1.45rem]">
                How many guests?
              </legend>
              <div className="mt-4 flex flex-wrap gap-2.5">
                {servingOptions.map((s) => (
                  <Chip
                    key={s}
                    active={details.servings === s}
                    onClick={() => toggle("servings", s)}
                  >
                    {s}
                  </Chip>
                ))}
              </div>
            </fieldset>

            <div className="grid gap-6 sm:grid-cols-2">
              <label htmlFor={`${id}-date`} className="block">
                <span className="font-display text-cocoa text-[1.45rem]">
                  Date needed
                </span>
                <input
                  id={`${id}-date`}
                  type="date"
                  className={fieldClass}
                  onChange={(e) => set({ date: e.target.value || undefined })}
                />
              </label>
              <label htmlFor={`${id}-msg`} className="block">
                <span className="font-display text-cocoa text-[1.45rem]">
                  Message on the cake
                </span>
                <input
                  id={`${id}-msg`}
                  type="text"
                  placeholder="Happy Birthday Aanya!"
                  className={fieldClass}
                  onChange={(e) =>
                    set({
                      notes: e.target.value
                        ? `Message on cake: "${e.target.value}"`
                        : undefined,
                    })
                  }
                />
              </label>
            </div>
          </form>

          {/* Order ticket */}
          <div className="lg:sticky lg:top-28 lg:self-start">
            <div className="relative overflow-hidden rounded-[32px] bg-white shadow-[0_40px_80px_-40px_rgba(59,32,22,0.55)]">
              <div className="bg-caramel text-cream flex items-center gap-4 px-7 py-5">
                <BrandBadge size={52} />
                <div>
                  <p className="font-script text-[28px] leading-none">
                    Your order note
                  </p>
                  <p className="text-cream/75 mt-1 text-[13px]">
                    Updates as you choose
                  </p>
                </div>
              </div>

              <div
                aria-live="polite"
                className="text-cocoa min-h-[13rem] px-7 pt-4 pb-2 text-[16px] leading-[1.75]"
              >
                <AnimatePresence mode="popLayout" initial={false}>
                  {message.split("\n").map((line, i) => (
                    <motion.p
                      key={line}
                      layout
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.35 }}
                      className={cn(
                        i === 0
                          ? "font-bold"
                          : "before:bg-caramel flex gap-2 before:mt-[0.7em] before:size-1.5 before:shrink-0 before:rounded-full",
                      )}
                    >
                      {line}
                    </motion.p>
                  ))}
                </AnimatePresence>
              </div>
              <div className="border-honey-deep border-t-2 border-dashed px-7 py-6">
                {url ? (
                  <a
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-13 w-full items-center justify-center gap-2.5 rounded-full bg-[#1f9d55] px-7 py-3.5 text-[16px] font-extrabold text-white transition-colors hover:bg-[#178246]"
                  >
                    <WhatsAppIcon className="size-5" />
                    Send on WhatsApp
                  </a>
                ) : (
                  <p className="bg-custard text-cocoa-soft rounded-2xl px-4 py-3 text-[14px] leading-relaxed">
                    WhatsApp ordering opens soon. The bakery&rsquo;s number
                    hasn&rsquo;t been added yet.
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
