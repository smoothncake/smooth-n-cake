"use client";

import { useCallback, useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { MessageCircle } from "lucide-react";
import { chat } from "@/lib/chat/config";
import { BrandBadge } from "@/components/shared/brand-badge";
import { OPEN_CHAT_EVENT } from "@/lib/chat-events";

// The chat window loads only when someone opens it, so it costs the page nothing at first.
const loadPanel = () => import("./chat-panel");
const ChatPanel = dynamic(loadPanel, { ssr: false });

/** Floating "Order now" button that opens the cake assistant. */
export function ChatLauncher() {
  const [open, setOpen] = useState(false);
  const [hint, setHint] = useState(false);
  const hintKey = `${chat.id}-chat-hint`;

  useEffect(() => {
    // a small speech bubble invites people to chat, once per visit
    const t = sessionStorage.getItem(hintKey)
      ? 0
      : window.setTimeout(() => setHint(true), 6000);
    return () => window.clearTimeout(t);
  }, [hintKey]);

  useEffect(() => {
    const onOpen = () => {
      setOpen(true);
      setHint(false);
      sessionStorage.setItem(hintKey, "1");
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

  return (
    <>
      {open && <ChatPanel onClose={close} />}
      <div
        className={`fixed right-4 bottom-4 z-[65] md:right-6 md:bottom-6 ${open ? "max-sm:hidden" : ""}`}
      >
        {hint && !open && (
          <button
            type="button"
            onClick={toggle}
            className="chat-pop text-chat-text absolute right-0 bottom-[4.6rem] w-max max-w-[230px] rounded-2xl rounded-br-md bg-white px-4 py-2.5 text-left text-[0.9rem] leading-snug font-semibold shadow-[0_14px_30px_-12px_rgba(0,0,0,.6)]"
          >
            {chat.texts.launcherHint}
          </button>
        )}
        <button
          type="button"
          onClick={toggle}
          onPointerEnter={() => void loadPanel()}
          aria-label={open ? "Close chat" : `Chat with ${chat.business.name}`}
          aria-expanded={open}
          className="group bg-butterscotch text-ink hover:bg-butterscotch-soft relative flex items-center gap-2.5 rounded-full py-2 pr-5 pl-2 shadow-[0_18px_40px_-12px_rgba(234,165,60,0.55)] transition-[transform,background-color] duration-300 active:scale-95"
        >
          <span
            aria-hidden
            className="chat-ping bg-butterscotch absolute inset-0 -z-10 rounded-full"
          />
          <span className="ring-ink/15 relative rounded-full ring-2">
            <BrandBadge size={40} />
            <span className="bg-ink text-butterscotch absolute -right-1 -bottom-1 grid size-5 place-items-center rounded-full">
              <MessageCircle className="size-3" strokeWidth={2.6} />
            </span>
          </span>
          <span className="text-[15px] font-bold">Order now</span>
        </button>
      </div>
    </>
  );
}
