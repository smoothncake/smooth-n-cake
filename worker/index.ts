interface KVNamespace {
  get(key: string): Promise<string | null>;
  put(key: string, value: string): Promise<void>;
}

interface Fetcher {
  fetch(request: Request): Promise<Response>;
}

interface Env {
  ASSETS: Fetcher;
  SITE_KV?: KVNamespace;
  ADMIN_PASSCODE?: string;
  GROQ_API_KEY?: string;
  OPENROUTER_API_KEY?: string;
}

const KEYS = {
  content: "site_content",
  passcode: "admin_passcode",
  groq: "groq_api_key",
  openrouter: "openrouter_api_key",
} as const;

function json(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json",
      "Cache-Control": "no-store",
    },
  });
}

async function getExpectedPasscode(env: Env): Promise<string> {
  if (env.SITE_KV) {
    const saved = await env.SITE_KV.get(KEYS.passcode);
    if (saved) return saved;
  }
  return env.ADMIN_PASSCODE || "smooth2026";
}

async function callOpenAICompat(
  url: string,
  apiKey: string,
  model: string,
  messages: { role: string; content: string }[],
): Promise<string | null> {
  const res = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model,
      messages,
      temperature: 0.5,
      max_tokens: 450,
    }),
  });
  if (!res.ok) return null;
  const data = (await res.json()) as {
    choices?: { message?: { content?: string } }[];
  };
  return data.choices?.[0]?.message?.content?.trim() || null;
}

const worker = {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    // 1. Public published site content
    if (url.pathname === "/api/content" && request.method === "GET") {
      if (!env.SITE_KV) return json({ content: null });
      const raw = await env.SITE_KV.get(KEYS.content);
      if (!raw) return json({ content: null });
      try {
        return json({ content: JSON.parse(raw) });
      } catch {
        return json({ content: null });
      }
    }

    // 2. Admin login verification
    if (url.pathname === "/api/admin/login" && request.method === "POST") {
      const body = (await request.json().catch(() => ({}))) as {
        passcode?: string;
      };
      const expected = await getExpectedPasscode(env);
      if (body.passcode !== expected) {
        return json({ ok: false }, 401);
      }
      return json({ ok: true });
    }

    // 3. Admin API key status
    if (url.pathname === "/api/admin/settings" && request.method === "GET") {
      const code = request.headers.get("x-admin-passcode") ?? "";
      const expected = await getExpectedPasscode(env);
      if (code !== expected) return json({ ok: false }, 401);

      const kvGroq = env.SITE_KV ? await env.SITE_KV.get(KEYS.groq) : null;
      const kvOr = env.SITE_KV ? await env.SITE_KV.get(KEYS.openrouter) : null;
      return json({
        hasGroq: Boolean(kvGroq || env.GROQ_API_KEY),
        hasOpenrouter: Boolean(kvOr || env.OPENROUTER_API_KEY),
      });
    }

    // 4. Save & Publish site content + rotate API keys / passcode
    if (url.pathname === "/api/admin/publish" && request.method === "POST") {
      const body = (await request.json().catch(() => ({}))) as {
        passcode?: string;
        content?: unknown;
        groqApiKey?: string;
        openrouterApiKey?: string;
        newPasscode?: string;
      };
      const expected = await getExpectedPasscode(env);
      if (body.passcode !== expected) {
        return json({ ok: false, error: "Unauthorized" }, 401);
      }
      if (!env.SITE_KV) {
        return json(
          { ok: false, error: "SITE_KV binding not configured" },
          503,
        );
      }
      if (body.content) {
        await env.SITE_KV.put(KEYS.content, JSON.stringify(body.content));
      }
      if (body.groqApiKey) {
        await env.SITE_KV.put(KEYS.groq, body.groqApiKey);
      }
      if (body.openrouterApiKey) {
        await env.SITE_KV.put(KEYS.openrouter, body.openrouterApiKey);
      }
      if (body.newPasscode) {
        await env.SITE_KV.put(KEYS.passcode, body.newPasscode);
      }
      return json({ ok: true });
    }

    // 5. Chat endpoint using rotated Groq / OpenRouter keys
    if (url.pathname === "/api/chat" && request.method === "POST") {
      const body = (await request.json().catch(() => ({}))) as {
        messages?: { role: string; content: string }[];
      };
      const msgs = Array.isArray(body.messages) ? body.messages.slice(-12) : [];
      if (!msgs.length) return json({ reply: null }, 400);

      const groqKey =
        (env.SITE_KV ? await env.SITE_KV.get(KEYS.groq) : null) ||
        env.GROQ_API_KEY;
      const orKey =
        (env.SITE_KV ? await env.SITE_KV.get(KEYS.openrouter) : null) ||
        env.OPENROUTER_API_KEY;

      const systemMsg = {
        role: "system",
        content:
          "You are the friendly cake assistant for Smooth n' Cake. Help customers choose ice cakes or customised cakes and ask for flavour, occasion, weight/quantity, date, customisation, cake message and their name. Never invent prices.",
      };

      if (groqKey) {
        const reply = await callOpenAICompat(
          "https://api.groq.com/openai/v1/chat/completions",
          groqKey,
          "llama-3.1-8b-instant",
          [systemMsg, ...msgs],
        ).catch(() => null);
        if (reply) return json({ reply, provider: "groq" });
      }

      if (orKey) {
        const reply = await callOpenAICompat(
          "https://openrouter.ai/api/v1/chat/completions",
          orKey,
          "meta-llama/llama-3.1-8b-instruct:free",
          [systemMsg, ...msgs],
        ).catch(() => null);
        if (reply) return json({ reply, provider: "openrouter" });
      }

      return json({ reply: null });
    }

    // 6. Serve static Next.js export assets
    return env.ASSETS.fetch(request);
  },
};

export default worker;
