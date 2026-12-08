"use client";

import { useCallback, useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { chat } from "@/lib/chat/config";
import { BrandBadge } from "@/components/shared/brand-badge";
import { WhatsAppIcon } from "@/components/shared/social-icons";
import { OPEN_CHAT_EVENT } from "@/lib/chat-events";
import type { EnquiryDetails } from "@/lib/whatsapp";

// The chat window loads only when someone opens it, so it costs the page nothing at first.
const loadPanel = () => import("./chat-panel");
const ChatPanel = dynamic(loadPanel, { ssr: false });

const WHATSAPP_ENQUIRY_TEXT =
  "Hello Sir, I would like to enquire about purchasing and ordering a cake from Smooth n' Cake.";

/** Floating animating logo chatbot launcher with a direct WhatsApp enquiry button below it. */
export function ChatLauncher() {
  const [open, setOpen] = useState(false);
  const [hint, setHint] = useState(false);
  const [initialOrder, setInitialOrder] = useState<{
    key: number;
    details?: EnquiryDetails;
  } | null>(null);
  const hintKey = `${chat.id}-chat-hint`;

  useEffect(() => {
    const t = sessionStorage.getItem(hintKey)
      ? 0
      : window.setTimeout(() => setHint(true), 6000);
    return () => window.clearTimeout(t);
  }, [hintKey]);

  useEffect(() => {
    const onOpen = (e: Event) => {
      const details = (e as CustomEvent<EnquiryDetails | undefined>).detail;
      setOpen(true);
      setHint(false);
      sessionStorage.setItem(hintKey, "1");
      setInitialOrder({ key: Date.now(), details });
    };
    window.addEventListener(OPEN_CHAT_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_CHAT_EVENT, onOpen);
  }, [hintKey]);

  const close = useCallback(() => setOpen(false), []);
  const toggle = () => {
    setOpen((o) => !o);
    setHint(false);
    sessionStorage.setItem(hintKey, "1");
  };

  const whatsappHref = chat.business.whatsappDigits
    ? `https://wa.me/${chat.business.whatsappDigits}?text=${encodeURIComponent(WHATSAPP_ENQUIRY_TEXT)}`
    : null;

  return (
    <>
      {open && (
        <ChatPanel
          key={initialOrder?.key ?? 0}
          onClose={close}
          initialOrder={initialOrder}
        />
      )}
      <div
        className={`fixed right-4 bottom-4 z-[65] flex flex-col items-center gap-3 md:right-6 md:bottom-6 ${open ? "max-sm:hidden" : ""}`}
      >
        {hint && !open && (
          <button
            type="button"
            onClick={toggle}
            className="chat-pop text-chat-text absolute right-16 bottom-16 w-max max-w-[230px] rounded-2xl rounded-br-md bg-white px-4 py-2.5 text-left text-[0.9rem] leading-snug font-semibold shadow-[0_14px_30px_-12px_rgba(0,0,0,.45)]"
          >
            {chat.texts.launcherHint}
          </button>
        )}

        {/* Animating Logo Chatbot Button */}
        <button
          type="button"
          onClick={toggle}
          onPointerEnter={() => void loadPanel()}
          aria-label={open ? "Close chat" : `Chat with ${chat.business.name}`}
          aria-expanded={open}
          className="group bg-ink ring-butterscotch/70 relative grid size-14 place-items-center rounded-full shadow-[0_18px_40px_-12px_rgba(13,9,7,0.65)] ring-2 transition-transform duration-300 hover:scale-105 active:scale-95"
        >
          <span
            aria-hidden
            className="chat-ping bg-butterscotch/70 absolute inset-0 -z-10 rounded-full"
          />
          <BrandBadge size={44} />
        </button>

        {/* Direct WhatsApp Enquiry Button */}
        {whatsappHref && (
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Enquire on WhatsApp"
            title="Chat on WhatsApp"
            className="grid size-12 place-items-center rounded-full bg-[#1f9d55] text-white shadow-[0_14px_30px_-10px_rgba(31,157,85,0.65)] transition-transform duration-300 hover:scale-105 hover:bg-[#178246] active:scale-95"
          >
            <WhatsAppIcon className="size-6" />
          </a>
        )}
      </div>
    </>
  );
}
