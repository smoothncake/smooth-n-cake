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
    if (sessionStorage.getItem(hintKey)) return;
    const showTimer = window.setTimeout(() => setHint(true), 5000);
    const hideTimer = window.setTimeout(() => {
      setHint(false);
      sessionStorage.setItem(hintKey, "1");
    }, 10500);
    return () => {
      window.clearTimeout(showTimer);
      window.clearTimeout(hideTimer);
    };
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
          <div className="chat-pop absolute right-16 bottom-16 flex w-max max-w-[215px] items-center gap-2 rounded-2xl rounded-br-md bg-white px-3.5 py-2 shadow-[0_14px_30px_-12px_rgba(0,0,0,.45)]">
            <button
              type="button"
              onClick={toggle}
              className="text-chat-text text-left text-[0.82rem] leading-snug font-semibold"
            >
              {chat.texts.launcherHint}
            </button>
            <button
              type="button"
              onClick={() => {
                setHint(false);
                sessionStorage.setItem(hintKey, "1");
              }}
              aria-label="Dismiss chat hint"
              className="text-cocoa-soft hover:text-cocoa -mr-1 grid size-5 shrink-0 place-items-center rounded-full text-[13px] font-bold"
            >
              ×
            </button>
          </div>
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
