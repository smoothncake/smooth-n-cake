import "server-only";
import { chat } from "./config";

/**
 * AI providers. Both OpenRouter and Groq speak the same "OpenAI chat completions" protocol, so one
 * function (ask) talks to either. Keys come from SERVER environment variables only:
 *   OPENROUTER_API_KEY, GROQ_API_KEY   (set at least one; both = automatic fallback)
 * Optional: CHAT_PRIMARY=groq|openrouter, OPENROUTER_MODEL, GROQ_MODEL.
 * Never import this file from client code ("server-only" makes the build fail if you do).
 */

export type Msg = { role: "user" | "assistant"; content: string };
export type Provider = {
  name: string;
  url: string;
  key: string;
  model: string;
  extra?: Record<string, unknown>;
};

const OR_URL = "https://openrouter.ai/api/v1/chat/completions";
const GROQ_URL = "https://api.groq.com/openai/v1/chat/completions";

// Free models change often. If one disappears, edit these lists or set OPENROUTER_MODEL / GROQ_MODEL.
const OR_DEFAULT = "nvidia/nemotron-3.5-lightning:free";
const GROQ_DEFAULT = "openai/gpt-oss-120b";
const OR_BACKUPS = [
  "nvidia/nemotron-3-ultra-550b-a55b:free",
  "google/gemma-4-31b-it:free",
  "nvidia/nemotron-3.5-super-vl:free",
];
const GROQ_BACKUPS = ["llama-3.3-70b-versatile"];

const orProvider = (key: string, model: string): Provider => ({
  name: `openrouter:${model}`,
  url: OR_URL,
  key,
  model,
  extra: { reasoning: { enabled: false } }, // some free models "think" for ages and return nothing
});
const groqProvider = (key: string, model: string): Provider => ({
  name: `groq:${model}`,
  url: GROQ_URL,
  key,
  model,
  extra: model.includes("gpt-oss") ? { reasoning_effort: "low" } : undefined,
});

/**
 * Order of attempts: the primary provider, then the OTHER provider (different company, different
 * limits), then backup models on both. Providers without a key are skipped.
 */
export function providerChain(): Provider[] {
  const orKey = process.env.OPENROUTER_API_KEY ?? "";
  const gqKey = process.env.GROQ_API_KEY ?? "";
  const or = (m: string) => orProvider(orKey, m);
  const gq = (m: string) => groqProvider(gqKey, m);
  const orModel = process.env.OPENROUTER_MODEL || OR_DEFAULT;
  const gqModel = process.env.GROQ_MODEL || GROQ_DEFAULT;
  const first =
    process.env.CHAT_PRIMARY === "groq"
      ? [gq(gqModel), or(orModel)]
      : [or(orModel), gq(gqModel)];
  const backups = [...OR_BACKUPS.map(or), ...GROQ_BACKUPS.map(gq)];
  const seen = new Set<string>();
  return [...first, ...backups].filter(
    (p) => p.key && !seen.has(p.name) && seen.add(p.name),
  );
}

/** Tidies a model's answer: no emojis, no hidden "thinking", plain bullets, no long dashes. */
export const cleanReply = (text: string) =>
  text
    .replace(/<think>[\s\S]*?<\/think>/gi, "")
    .replace(
      /[\p{Extended_Pictographic}\u{1F1E6}-\u{1F1FF}\u{FE0F}\u{200D}\u{20E3}]/gu,
      "",
    )
    .replace(/[ \t]+([.,!?])/g, "$1")
    .replace(/[ \t]{2,}/g, " ")
    .replace(/^[ \t]*[-*][ \t]+/gm, "• ")
    .replace(/^#+\s*/gm, "")
    .replace(/\n{3,}/g, "\n\n")
    .replace(/\s[—–]\s/g, ", ")
    .replace(/[—–]/g, ", ")
    .trim();

/** One call to one provider. Throws on any problem (HTTP error, timeout, empty answer) so the caller can try the next. */
export async function ask(
  p: Provider,
  messages: Msg[],
  signal: AbortSignal,
  system: string,
  reminder: string | null = null,
  maxTokens = 600,
) {
  const res = await fetch(p.url, {
    method: "POST",
    signal,
    headers: {
      Authorization: `Bearer ${p.key}`,
      "Content-Type": "application/json",
      "HTTP-Referer": chat.siteUrl, // OpenRouter uses these two for its app rankings; Groq ignores them
      "X-Title": chat.business.name,
    },
    body: JSON.stringify({
      model: p.model,
      messages: [
        { role: "system", content: system },
        ...messages,
        ...(reminder ? [{ role: "system", content: reminder }] : []),
      ],
      temperature: 0.7,
      max_tokens: maxTokens,
      ...p.extra,
    }),
  });
  if (!res.ok) {
    const detail = await res.text().catch(() => "");
    throw new Error(`${p.name} ${res.status} ${detail.slice(0, 160)}`);
  }
  const data = await res.json();
  const text = cleanReply(data?.choices?.[0]?.message?.content ?? "");
  if (!text) throw new Error(`${p.name} empty`);
  return text;
}
