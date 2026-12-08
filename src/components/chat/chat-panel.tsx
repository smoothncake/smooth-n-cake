"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowUp,
  Check,
  Copy,
  MapPin,
  RotateCcw,
  X,
} from "lucide-react";
import { chat } from "@/lib/chat/config";
import { guidedSteps } from "@/lib/chat/guided";
import {
  CHIPS,
  INSTANT,
  ruleReply,
  welcome,
  type RuleReply,
} from "@/lib/chat/rules";
import { BrandBadge } from "@/components/shared/brand-badge";
import { WhatsAppIcon } from "@/components/shared/social-icons";

/** Order details: { key: value }. Keys come from chat.order.fields. */
type Order = Record<string, string>;
type Msg = {
  id: number;
  role: "user" | "assistant";
  text: string;
  chips?: string[];
  links?: RuleReply["links"];
  order?: Order;
};
/** Offline order flow: which question we're on and the answers so far. */
type Guided = { step: number; answers: Order };

const STORE = `${chat.id}-chat-v1`; // sessionStorage: survives a refresh, not a new visit
const FIELDS = chat.order.fields;
const whatsappUrl = (message: string) =>
  `https://wa.me/${chat.business.whatsappDigits}?text=${encodeURIComponent(message)}`;

function parseOrder(text: string): { text: string; order?: Order } {
  const at = text.indexOf("[[ORDER]]");
  if (at < 0) return { text };
  const rest = text.slice(at + 9);
  const json = rest.slice(rest.indexOf("{"), rest.lastIndexOf("}") + 1);
  let order: Order | undefined;
  try {
    const o = JSON.parse(json) as Record<string, unknown>;
    order = Object.fromEntries(
      Object.entries(o)
        .filter(([, v]) => typeof v === "string" && v.trim())
        .map(([k, v]) => [k, (v as string).trim()]),
    ) as Order;
    // drop vague values the model sometimes writes ("yes", "none")
    for (const k of Object.keys(order))
      if (/^(yes|no|true|false|none|null|n\/a)$/i.test(order[k]))
        delete order[k];
  } catch {
    order = undefined;
  }
  return {
    text: text.slice(0, at).trim(),
    order: order && Object.keys(order).length ? order : undefined,
  };
}

function orderMessage(o: Order) {
  const lines = FIELDS.filter((f) => o[f.key]).map(
    (f) => `${f.waLabel ?? f.label}: ${o[f.key]}`,
  );
  return `${chat.order.intro}\n\n${lines.join("\n")}\n\n${chat.order.outro}`;
}

const noEmoji = (s: string) =>
  s
    .replace(
      /[\p{Extended_Pictographic}\u{1F1E6}-\u{1F1FF}\u{FE0F}\u{200D}\u{20E3}]/gu,
      "",
    )
    .replace(/[ \t]{2,}/g, " ");

/** **bold** inside a line. */
function Inline({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
        part.startsWith("**") && part.endsWith("**") ? (
          <strong key={i} className="text-chat-text font-bold">
            {part.slice(2, -2)}
          </strong>
        ) : (
          part
        ),
      )}
    </>
  );
}

const isItem = (l: string) => /^([•\-*]|\d+[.)])\s+/.test(l);
const stripBullet = (l: string) => l.replace(/^([•\-*]|\d+[.)])\s+/, "");

function Bullets({ lines }: { lines: string[] }) {
  return (
    <ul className="space-y-2 pl-1">
      {lines.map((l, i) => (
        <li key={i} className="flex gap-2.5">
          <span
            aria-hidden
            className="bg-chat-accent-soft mt-[0.62em] size-[7px] shrink-0 rounded-full"
          />
          <span className="min-w-0">
            <Inline text={stripBullet(l)} />
          </span>
        </li>
      ))}
    </ul>
  );
}

/** Message text: paragraphs (blank line), bullet lists and **bold**. URLs get their own buttons. */
function Text({ text }: { text: string }) {
  const clean = noEmoji(text)
    .replace(/https?:\/\/\S+/g, "")
    .replace(/[ \t]+([.,!?])/g, "$1")
    .trim();
  return (
    <div className="space-y-3">
      {clean.split(/\n\s*\n/).map((block, b) => {
        const lines = block
          .split("\n")
          .map((l) => l.trim())
          .filter(Boolean);
        if (lines.length && lines.every(isItem))
          return <Bullets key={b} lines={lines} />;
        const first = lines.findIndex(isItem);
        if (first > 0 && lines.slice(first).every(isItem)) {
          return (
            <div key={b} className="space-y-2.5">
              <p>
                <Inline text={lines.slice(0, first).join(" ")} />
              </p>
              <Bullets lines={lines.slice(first)} />
            </div>
          );
        }
        return (
          <p key={b}>
            {lines.map((l, i) => (
              <span key={i} className="block">
                <Inline text={l} />
              </span>
            ))}
          </p>
        );
      })}
    </div>
  );
}

function CopyButton({ text }: { text: string }) {
  const [done, setDone] = useState(false);
  async function copy() {
    try {
      await navigator.clipboard.writeText(
        noEmoji(text)
          .replace(/\*\*/g, "")
          .replace(/https?:\/\/\S+/g, "")
          .trim(),
      );
      setDone(true);
      window.setTimeout(() => setDone(false), 1600);
    } catch {
      setDone(false);
    }
  }
  return (
    <button
      type="button"
      onClick={copy}
      className="text-chat-text/45 hover:text-chat-text -ml-1 inline-flex min-h-8 items-center gap-1.5 rounded-full px-2 text-[0.8rem] transition-colors hover:bg-white"
    >
      {done ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}{" "}
      {done ? "Copied" : "Copy"}
    </button>
  );
}

/** How long the bot "thinks": a natural beat that grows a little with the reply length. */
const thinkTime = (reply: string) => Math.min(2600, 900 + reply.length * 6);
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
function startThinking() {
  const started = Date.now();
  return async (reply: string) => {
    const left = thinkTime(reply) - (Date.now() - started);
    if (left > 0) await sleep(left);
  };
}

const THINKING = chat.texts.thinking;

function Avatar() {
  return (
    <span aria-hidden className="mt-0.5 shrink-0">
      <BrandBadge size={32} />
    </span>
  );
}

function Thinking() {
  const [step, setStep] = useState(0);
  useEffect(() => {
    const id = window.setInterval(
      () => setStep((s) => Math.min(s + 1, THINKING.length - 1)),
      1100,
    );
    return () => window.clearInterval(id);
  }, []);
  return (
    <div
      className="chat-in flex gap-2.5"
      role="status"
      aria-label={`${chat.business.name} is typing`}
    >
      <Avatar />
      <div className="ring-chat-text/[.06] flex items-center gap-3 rounded-[1.25rem] rounded-tl-md bg-white px-4 py-3 ring-1">
        <span className="flex items-center gap-1.5">
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className="chat-dot bg-chat-accent-soft size-2 rounded-full"
              style={{ animationDelay: `${i * 160}ms` }}
            />
          ))}
        </span>
        <span key={step} className="chat-in text-chat-text/55 text-[0.82rem]">
          {THINKING[step]}…
        </span>
      </div>
    </div>
  );
}

function OrderCard({ order }: { order: Order }) {
  return (
    <div className="bg-chat-card ring-chat-accent-light rounded-[1.25rem] p-4 ring-1">
      <p className="font-display text-chat-text text-[1.15rem]">
        {chat.order.cardTitle}
      </p>
      <dl className="mt-2 grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 text-[0.86rem]">
        {FIELDS.filter((f) => order[f.key]).map((f) => (
          <div key={f.key} className="contents">
            <dt className="text-chat-text/55">{f.label}</dt>
            <dd className="font-semibold">{order[f.key]}</dd>
          </div>
        ))}
      </dl>
      {chat.business.whatsappDigits ? (
        <>
          <a
            href={whatsappUrl(orderMessage(order))}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#1f9d55] px-4 text-[0.92rem] font-bold text-white transition-colors hover:bg-[#178246]"
          >
            <WhatsAppIcon className="size-[18px]" /> {chat.texts.sendButton}
          </a>
          <p className="text-chat-text/55 mt-2 text-center text-[0.75rem]">
            {chat.texts.sendNote}
          </p>
        </>
      ) : (
        <p className="text-chat-text/60 mt-3 text-[0.8rem]">
          WhatsApp ordering opens soon.
        </p>
      )}
    </div>
  );
}

const firstMessage = (): Msg => ({ id: 0, role: "assistant", ...welcome });

export default function ChatPanel({ onClose }: { onClose: () => void }) {
  const [msgs, setMsgs] = useState<Msg[]>(() => {
    try {
      const saved = JSON.parse(sessionStorage.getItem(STORE) ?? "null");
      if (Array.isArray(saved) && saved.length) return saved as Msg[];
    } catch {
      // ignore a corrupt saved chat
    }
    return [firstMessage()];
  });
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [away, setAway] = useState(false); // scrolled up from the newest message
  const [guided, setGuided] = useState<Guided | null>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const field = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    sessionStorage.setItem(STORE, JSON.stringify(msgs.slice(-40)));
  }, [msgs]);
  useEffect(() => {
    scroller.current?.scrollTo({
      top: scroller.current.scrollHeight,
      behavior: "smooth",
    });
  }, [msgs, busy]);
  useEffect(() => {
    field.current?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const add = (m: Omit<Msg, "id">) =>
    setMsgs((list) => [...list, { ...m, id: (list.at(-1)?.id ?? 0) + 1 }]);

  /** Ask the next offline question, or finish with the order card. */
  function nextGuided(state: Guided) {
    const step = guidedSteps[state.step];
    if (step) {
      setGuided(state);
      add({ role: "assistant", text: step.question, chips: step.chips });
      return;
    }
    setGuided(null);
    add({
      role: "assistant",
      text: "Thank you! Here's your cake request. Tap the button to send it to the bakery on WhatsApp.",
      order: state.answers,
    });
  }

  async function send(text: string) {
    const q = text.trim();
    if (!q || busy) return;
    setInput("");
    const history = [...msgs, { id: -1, role: "user" as const, text: q }];
    add({ role: "user", text: q });
    const settle = startThinking();
    setBusy(true);

    // offline order flow in progress: this message answers the current question
    if (guided) {
      const step = guidedSteps[guided.step];
      const answers = step.skip?.includes(q)
        ? guided.answers
        : { ...guided.answers, [step.key]: q };
      await settle(q);
      setBusy(false);
      nextGuided({ step: guided.step + 1, answers });
      return;
    }

    if (INSTANT.has(q)) {
      const r = ruleReply(q);
      await settle(r.text);
      setBusy(false);
      add({ role: "assistant", ...r });
      return;
    }

    let reply: string | null = null;
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: history
            .slice(-16)
            .map((m) => ({ role: m.role, content: m.text })),
        }),
      });
      const data = (await res.json().catch(() => ({}))) as { reply?: unknown };
      reply = typeof data.reply === "string" ? data.reply : null;
    } catch {
      reply = null;
    }

    if (reply) {
      await settle(reply);
      setBusy(false);
      const { text: body, order } = parseOrder(reply);
      const mapLink =
        chat.business.directionsUrl &&
        /map|direction|address|location|where/i.test(q + body)
          ? [{ label: "Open Google Maps", href: chat.business.directionsUrl }]
          : undefined;
      add({
        role: "assistant",
        text: body || "Here is your summary.",
        order,
        links: mapLink,
      });
      return;
    }

    // No AI available: wanting to order starts the guided flow, anything else gets a rule answer.
    const wantsOrder =
      q === CHIPS.order ||
      /\b(order|book|plan|custom|birthday|wedding|anniversary|party)\b/i.test(
        q,
      );
    if (wantsOrder) {
      await settle(guidedSteps[0].question);
      setBusy(false);
      nextGuided({ step: 0, answers: {} });
      return;
    }
    const fallback = ruleReply(q);
    await settle(fallback.text);
    setBusy(false);
    add({ role: "assistant", ...fallback });
  }

  const reset = () => {
    sessionStorage.removeItem(STORE);
    setGuided(null);
    setMsgs([firstMessage()]);
  };
  const last = msgs.at(-1);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Chat with ${chat.business.name}`}
      className="chat-pop bg-chat-bg text-chat-text fixed inset-0 z-[70] flex flex-col overflow-hidden sm:inset-auto sm:right-6 sm:bottom-6 sm:h-[min(680px,calc(100svh-3rem))] sm:w-[400px] sm:rounded-[1.75rem] sm:shadow-[0_40px_80px_-30px_rgba(0,0,0,.8),0_0_0_1px_rgba(255,246,234,.08)]"
    >
      {/* Header */}
      <div className="bg-chat-dark text-chat-header-text relative flex items-center gap-3 px-4 pt-[max(1rem,env(safe-area-inset-top))] pb-4">
        <span className="ring-chat-gold/70 shrink-0 rounded-full ring-2">
          <BrandBadge size={46} />
        </span>
        <div className="min-w-0 flex-1">
          <p className="font-display text-chat-header-text text-[1.25rem] leading-tight">
            {chat.texts.headerTitle}
          </p>
          <p className="text-chat-header-text/70 flex items-center gap-1.5 text-[0.8rem]">
            <span className="size-2 rounded-full bg-[#3ccf7a]" aria-hidden />
            {chat.texts.headerSubtitle}
          </p>
        </div>
        <button
          type="button"
          onClick={reset}
          aria-label="Start a new chat"
          className="text-chat-header-text/70 hover:text-chat-header-text grid size-10 place-items-center rounded-full transition-colors hover:bg-white/10"
        >
          <RotateCcw className="size-[18px]" />
        </button>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close chat"
          className="text-chat-header-text/80 hover:text-chat-header-text grid size-10 place-items-center rounded-full transition-colors hover:bg-white/10"
        >
          <X className="size-5" />
        </button>
      </div>

      {/* Messages */}
      <div
        ref={scroller}
        onScroll={(e) => {
          const el = e.currentTarget;
          setAway(el.scrollHeight - el.scrollTop - el.clientHeight > 160);
        }}
        aria-live="polite"
        className="flex-1 space-y-6 overflow-y-auto overscroll-contain px-4 pt-6 pb-4"
      >
        {msgs.map((m) =>
          m.role === "user" ? (
            <div key={m.id} className="chat-in flex justify-end">
              <p className="bg-chat-accent max-w-[82%] rounded-[1.25rem] rounded-br-md px-4 py-2.5 text-[0.95rem] leading-relaxed text-white shadow-[0_8px_18px_-12px_rgba(166,90,18,.8)]">
                {m.text}
              </p>
            </div>
          ) : (
            <div key={m.id} className="chat-in flex gap-2.5">
              <Avatar />
              <div className="max-w-[88%] min-w-0 space-y-2.5">
                <div className="text-chat-text/90 pt-1 text-[0.97rem] leading-[1.65]">
                  <Text text={m.text} />
                </div>
                {m.id > 0 && <CopyButton text={m.text} />}
                {m.order && <OrderCard order={m.order} />}
                {m.links
                  ?.filter((l) => l.href)
                  .map((l) => (
                    <a
                      key={l.href}
                      href={l.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex min-h-10 items-center gap-2 rounded-full px-4 text-[0.86rem] font-bold text-white hover:opacity-90 ${l.href.includes("wa.me") ? "bg-[#1f9d55]" : "bg-chat-dark"}`}
                    >
                      {l.href.includes("wa.me") ? (
                        <WhatsAppIcon className="size-4" />
                      ) : (
                        <MapPin className="size-4" />
                      )}{" "}
                      {l.label}
                    </a>
                  ))}
              </div>
            </div>
          ),
        )}

        {busy && <Thinking />}

        {!busy && last?.role === "assistant" && last.chips && (
          <div className="flex flex-wrap gap-2 pl-[2.6rem]">
            {last.chips.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => send(c)}
                className="text-chat-text ring-chat-accent-mid hover:bg-chat-accent hover:ring-chat-accent min-h-10 rounded-full bg-white px-3.5 text-[0.86rem] font-semibold ring-1 transition-colors hover:text-white"
              >
                {c}
              </button>
            ))}
          </div>
        )}
      </div>

      {away && (
        <button
          type="button"
          onClick={() =>
            scroller.current?.scrollTo({
              top: scroller.current.scrollHeight,
              behavior: "smooth",
            })
          }
          aria-label="Scroll to the newest message"
          className="chat-in text-chat-text ring-chat-text/10 hover:bg-chat-bg absolute bottom-[7.25rem] left-1/2 z-10 grid size-10 -translate-x-1/2 place-items-center rounded-full bg-white shadow-[0_8px_20px_-8px_rgba(42,23,18,.45)] ring-1"
        >
          <ArrowDown className="size-[18px]" />
        </button>
      )}

      {/* Input */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          void send(input);
        }}
        className="border-chat-text/[.07] border-t bg-white px-3 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]"
      >
        <div className="bg-chat-bg ring-chat-text/10 focus-within:ring-chat-accent-soft flex items-end gap-2 rounded-[1.5rem] p-1.5 pl-4 ring-1 focus-within:ring-2">
          <textarea
            ref={field}
            value={input}
            onChange={(e) => setInput(e.target.value.slice(0, 600))}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                void send(input);
              }
            }}
            rows={1}
            placeholder={guided ? "Type your answer…" : chat.texts.placeholder}
            aria-label="Your message"
            className="text-chat-text placeholder:text-chat-text/40 max-h-28 min-h-10 flex-1 resize-none bg-transparent py-2 text-[16px] leading-snug outline-none"
          />
          <button
            type="submit"
            disabled={!input.trim() || busy}
            aria-label="Send"
            className="bg-chat-accent hover:bg-chat-accent-dark grid size-10 shrink-0 place-items-center rounded-full text-white transition-[background-color,opacity,transform] active:scale-95 disabled:opacity-40"
          >
            <ArrowUp className="size-5" strokeWidth={2.4} />
          </button>
        </div>
        <p className="text-chat-text/45 mt-2 text-center text-[0.7rem]">
          {chat.texts.footnote}
        </p>
      </form>
    </div>
  );
}
