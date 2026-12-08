"use client";

import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { useSiteContent } from "@/lib/cms/store";
import { primaryCta } from "@/components/shared/buttons";
import { openChat } from "@/lib/chat-events";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

const DISMISS_KEY = "snc-promo-dismissed-v1";

/** Promotional pop-up advertisement controlled from /admin. */
export function PromoPopup() {
  const { popup, contact } = useSiteContent();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!popup.enabled) return;
    if (sessionStorage.getItem(DISMISS_KEY)) return;
    const timer = window.setTimeout(() => setOpen(true), 1400);
    return () => window.clearTimeout(timer);
  }, [popup.enabled]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") dismiss();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  function dismiss() {
    sessionStorage.setItem(DISMISS_KEY, "1");
    setOpen(false);
  }

  function handleAction() {
    dismiss();
    if (popup.ctaAction === "whatsapp") {
      const url = buildWhatsAppUrl({ notes: popup.title });
      if (url) {
        window.open(url, "_blank", "noopener,noreferrer");
        return;
      }
      if (contact.whatsappNumber) {
        const digits = contact.whatsappNumber.replace(/\D/g, "");
        window.open(
          `https://wa.me/${digits}?text=${encodeURIComponent(`Hi! I saw your offer: ${popup.title}`)}`,
          "_blank",
          "noopener,noreferrer",
        );
        return;
      }
    }
    if (popup.ctaAction === "flavours") {
      document.getElementById("flavours")?.scrollIntoView({ behavior: "smooth" });
      return;
    }
    openChat({ cakeName: popup.title });
  }

  if (!popup.enabled || !open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={popup.title || "Special announcement"}
      className="bg-ink/65 fixed inset-0 z-[80] flex items-center justify-center p-4 backdrop-blur-xs"
    >
      <div className="bg-sugar ring-cocoa/10 relative w-full max-w-[440px] overflow-hidden rounded-[28px] shadow-[0_40px_90px_-30px_rgba(13,9,7,0.85)] ring-1">
        <button
          type="button"
          onClick={dismiss}
          aria-label="Close announcement"
          className="bg-ink/75 text-cream hover:bg-ink absolute top-3.5 right-3.5 z-10 grid size-9 place-items-center rounded-full transition-colors"
        >
          <X className="size-4.5" />
        </button>

        {popup.imageSrc && (
          <div className="bg-oat relative h-48 w-full overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={popup.imageSrc}
              alt={popup.title}
              className="h-full w-full object-cover"
            />
          </div>
        )}

        <div className="p-6 text-center sm:p-7">
          {popup.badge && (
            <span className="bg-caramel inline-block rounded-full px-3.5 py-1 text-[11.5px] font-bold tracking-wide text-white uppercase">
              {popup.badge}
            </span>
          )}
          <h2 className="font-display text-cocoa mt-3 text-[1.85rem] leading-tight font-semibold">
            {popup.title}
          </h2>
          {popup.body && (
            <p className="text-cocoa-soft mt-2.5 text-[15px] leading-relaxed">
              {popup.body}
            </p>
          )}
          <div className="mt-6 flex flex-col gap-2">
            <button
              type="button"
              onClick={handleAction}
              className={`${primaryCta} w-full`}
            >
              {popup.ctaText || "Order now"}
            </button>
            <button
              type="button"
              onClick={dismiss}
              className="text-cocoa-soft hover:text-cocoa min-h-9 text-[13px] font-medium transition-colors"
            >
              No thanks, maybe later
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
