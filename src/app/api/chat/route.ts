/**
 * POST /api/chat    body: { messages: [{ role: "user" | "assistant", content: string }, ...] }
 * Answer:           { reply: string, provider: string }   or   { reply: null }
 *
 * API keys stay on the server (environment variables). The browser never sees them.
 * Tries each model in turn (primary provider, then the other provider, then backups) and moves on at
 * the first error, rate limit, timeout or empty answer. If every provider fails it returns
 * { reply: null } and the browser answers from the built-in rules, so the chat never goes silent.
 */
import { chat } from "@/lib/chat/config";
import { systemPrompt, reminder } from "@/lib/chat/knowledge";
import { ask, providerChain, type Msg, type Provider } from "@/lib/chat/llm";

export const maxDuration = 60; // seconds (Vercel). Free plans cap this lower; the loop below stays inside 50.

// Best-effort limit per visitor (per server instance): 20 messages a minute.
// For stronger protection add a shared store such as Upstash Redis.
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const list = (hits.get(ip) ?? []).filter((t) => now - t < 60_000);
  list.push(now);
  hits.set(ip, list);
  if (hits.size > 5000) hits.clear();
  return list.length > 20;
}

const FIELDS = chat.order.fields.map((f) => f.key);
const TRIGGER = new RegExp(
  chat.order.triggers
    .map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
    .join("|"),
  "i",
);
const JUNK = /^(yes|no|none|n\/a|null|true|false|-)$/i;
const orderReady = (o: Record<string, string>) =>
  chat.order.required.every((k) => o[k]) &&
  (!chat.order.requireAny.length || chat.order.requireAny.some((k) => o[k]));

/**
 * Quality gate: models sometimes add the [[ORDER]] marker too early (before they asked for the name or
 * date), which would show an incomplete order card. If the marker's JSON is missing a required value,
 * remove the marker so the chat simply continues; the card appears once everything is known.
 */
function checkMarker(replyText: string) {
  const at = replyText.indexOf("[[ORDER]]");
  if (at < 0) return replyText;
  let order: Record<string, string> = {};
  try {
    const rest = replyText.slice(at + 9);
    const raw = JSON.parse(
      rest.slice(rest.indexOf("{"), rest.lastIndexOf("}") + 1),
    ) as Record<string, unknown>;
    order = Object.fromEntries(
      FIELDS.filter(
        (k) =>
          typeof raw[k] === "string" &&
          (raw[k] as string).trim() &&
          !JUNK.test((raw[k] as string).trim()),
      ).map((k) => [k, (raw[k] as string).trim()]),
    );
  } catch {
    // unreadable marker: drop it
  }
  return orderReady(order)
    ? `${replyText.slice(0, at).trim()}\n[[ORDER]]${JSON.stringify(order)}`
    : replyText.slice(0, at).trim();
}

/** Safety net: if the model forgot the [[ORDER]] marker, ask it once to extract the order as JSON. */
async function extractOrder(p: Provider, messages: Msg[], replyText: string) {
  try {
    const transcript = [
      ...messages,
      { role: "assistant" as const, content: replyText },
    ]
      .map(
        (m) => `${m.role === "user" ? "Customer" : "Business"}: ${m.content}`,
      )
      .join("\n");
    const out = await ask(
      p,
      [{ role: "user", content: transcript }],
      AbortSignal.timeout(8000),
      `Read this chat with a business and return ONLY a JSON object with the customer's order, using these string keys when stated by the customer:\n${chat.order.fields.map((f) => `- ${f.key}: ${f.ask}`).join("\n")}\nUse only what the customer said. If a required value is missing (${[...chat.order.required, ...(chat.order.requireAny.length ? [`one of ${chat.order.requireAny.join("/")}`] : [])].join(", ")}), return {}.`,
      null,
      400,
    );
    const raw = JSON.parse(
      out.slice(out.indexOf("{"), out.lastIndexOf("}") + 1),
    ) as Record<string, unknown>;
    const order = Object.fromEntries(
      FIELDS.filter(
        (k) =>
          typeof raw[k] === "string" &&
          (raw[k] as string).trim() &&
          !JUNK.test((raw[k] as string).trim()),
      ).map((k) => [k, (raw[k] as string).trim()]),
    );
    return orderReady(order) ? order : null;
  } catch {
    return null;
  }
}

export async function POST(req: Request) {
  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";
  if (limited(ip))
    return Response.json({ reply: null, reason: "busy" }, { status: 429 });

  let body: { messages?: Msg[] };
  try {
    body = await req.json();
  } catch {
    return Response.json({ reply: null }, { status: 400 });
  }
  // Sanitise what the browser sent: only user/assistant text, last 16 messages, each capped in length
  const messages = (Array.isArray(body.messages) ? body.messages : [])
    .filter(
      (m) =>
        (m.role === "user" || m.role === "assistant") &&
        typeof m.content === "string" &&
        m.content.trim(),
    )
    .slice(-16)
    .map((m) => ({ role: m.role, content: m.content.slice(0, 1200) }));
  if (!messages.length || messages.at(-1)!.role !== "user")
    return Response.json({ reply: null }, { status: 400 });

  const system = systemPrompt();
  const started = Date.now();
  for (const p of providerChain()) {
    const left = 50_000 - (Date.now() - started);
    if (left < 3000) break;
    try {
      let replyText = checkMarker(
        await ask(
          p,
          messages,
          AbortSignal.timeout(Math.min(15_000, left)),
          system,
          reminder(),
        ),
      );
      if (
        !replyText.includes("[[ORDER]]") &&
        TRIGGER.test(
          messages
            .filter((m) => m.role === "user")
            .map((m) => m.content)
            .join(" "),
        )
      ) {
        const order = await extractOrder(p, messages, replyText);
        if (order) replyText += `\n[[ORDER]]${JSON.stringify(order)}`;
      }
      return Response.json({ reply: replyText, provider: p.name });
    } catch (e) {
      console.warn("[chat] fallback:", (e as Error).message);
    }
  }
  return Response.json({ reply: null });
}
