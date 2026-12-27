interface KVNamespace {
  get(key: string): Promise<string | null>;
  getWithMetadata<T = unknown>(
    key: string,
    type: "arrayBuffer",
  ): Promise<{ value: ArrayBuffer | null; metadata: T | null }>;
  put(
    key: string,
    value: string | ArrayBuffer | Uint8Array,
    options?: { metadata?: Record<string, unknown> },
  ): Promise<void>;
}

interface R2ObjectBody {
  body: ReadableStream;
  httpMetadata?: { contentType?: string };
}

interface R2Bucket {
  get(key: string): Promise<R2ObjectBody | null>;
  put(
    key: string,
    value: ArrayBuffer | Uint8Array | string,
    options?: { httpMetadata?: { contentType?: string } },
  ): Promise<unknown>;
}

interface Fetcher {
  fetch(request: Request): Promise<Response>;
}

interface Env {
  ASSETS: Fetcher;
  SITE_KV?: KVNamespace;
  MEDIA_BUCKET?: R2Bucket;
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

const ALLOWED_UPLOAD_TYPES = new Set([
  "image/webp",
  "image/jpeg",
  "image/png",
  "video/mp4",
  "video/webm",
  "video/quicktime",
]);

function timingSafeEqual(a: string, b: string): boolean {
  const maxLen = Math.max(a.length, b.length);
  let diff = a.length ^ b.length;
  for (let i = 0; i < maxLen; i++) {
    diff |= (a.charCodeAt(i) || 0) ^ (b.charCodeAt(i) || 0);
  }
  return diff === 0;
}

function json(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json",
      "Cache-Control": "no-store, no-cache, must-revalidate",
      "CDN-Cache-Control": "no-store",
      Pragma: "no-cache",
      "X-Content-Type-Options": "nosniff",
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
      temperature: 0.4,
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

    // 1. Serve uploaded media from Cloudflare R2 or KV with Range (206) + edge cache
    if (url.pathname.startsWith("/media/") && request.method === "GET") {
      const key = decodeURIComponent(url.pathname.slice(7));
      if (!key) return new Response("Not found", { status: 404 });

      if (env.MEDIA_BUCKET) {
        const obj = await env.MEDIA_BUCKET.get(key);
        if (obj) {
          return new Response(obj.body, {
            headers: {
              "Content-Type":
                obj.httpMetadata?.contentType || "application/octet-stream",
              "Cache-Control": "public, max-age=31536000, immutable",
              "Accept-Ranges": "bytes",
              "X-Content-Type-Options": "nosniff",
              "Content-Security-Policy":
                "default-src 'none'; img-src 'self'; media-src 'self'",
            },
          });
        }
      }

      if (env.SITE_KV) {
        const item = await env.SITE_KV.getWithMetadata<{
          contentType?: string;
        }>(`media:${key}`, "arrayBuffer");
        if (item.value) {
          const total = item.value.byteLength;
          const contentType =
            item.metadata?.contentType || "application/octet-stream";
          const baseHeaders: Record<string, string> = {
            "Content-Type": contentType,
            "Cache-Control": "public, max-age=31536000, immutable",
            "Accept-Ranges": "bytes",
            "X-Content-Type-Options": "nosniff",
            "Content-Security-Policy":
              "default-src 'none'; img-src 'self'; media-src 'self'",
          };

          const rangeHeader = request.headers.get("range");
          if (rangeHeader && rangeHeader.startsWith("bytes=")) {
            const [rawStart, rawEnd] = rangeHeader.slice(6).split("-");
            const start = rawStart ? parseInt(rawStart, 10) : 0;
            const end = rawEnd
              ? Math.min(parseInt(rawEnd, 10), total - 1)
              : total - 1;
            if (
              Number.isFinite(start) &&
              Number.isFinite(end) &&
              start >= 0 &&
              start <= end &&
              start < total
            ) {
              const chunk = item.value.slice(start, end + 1);
              return new Response(chunk, {
                status: 206,
                headers: {
                  ...baseHeaders,
                  "Content-Range": `bytes ${start}-${end}/${total}`,
                  "Content-Length": String(chunk.byteLength),
                },
              });
            }
          }

          return new Response(item.value, {
            headers: {
              ...baseHeaders,
              "Content-Length": String(total),
            },
          });
        }
      }

      return new Response("Not found", { status: 404 });
    }

    // 2. Public published site content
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

    // 3. Admin login verification
    if (url.pathname === "/api/admin/login" && request.method === "POST") {
      const body = (await request.json().catch(() => ({}))) as {
        passcode?: string;
      };
      const expected = await getExpectedPasscode(env);
      if (!timingSafeEqual(body.passcode ?? "", expected)) {
        return json({ ok: false }, 401);
      }
      return json({ ok: true });
    }

    // 4. Admin API key & storage status
    if (url.pathname === "/api/admin/settings" && request.method === "GET") {
      const code = request.headers.get("x-admin-passcode") ?? "";
      const expected = await getExpectedPasscode(env);
      if (!timingSafeEqual(code, expected)) return json({ ok: false }, 401);

      const kvGroq = env.SITE_KV ? await env.SITE_KV.get(KEYS.groq) : null;
      const kvOr = env.SITE_KV ? await env.SITE_KV.get(KEYS.openrouter) : null;
      return json({
        hasGroq: Boolean(kvGroq || env.GROQ_API_KEY),
        hasOpenrouter: Boolean(kvOr || env.OPENROUTER_API_KEY),
        hasR2: Boolean(env.MEDIA_BUCKET || env.SITE_KV),
      });
    }

    // 5. Upload optimized image or video to Cloudflare R2 or KV
    if (url.pathname === "/api/admin/upload" && request.method === "POST") {
      const code = request.headers.get("x-admin-passcode") ?? "";
      const expected = await getExpectedPasscode(env);
      if (!timingSafeEqual(code, expected)) {
        return json({ ok: false, error: "Unauthorized" }, 401);
      }
      if (!env.MEDIA_BUCKET && !env.SITE_KV) {
        return json({ ok: false, error: "Storage not connected" }, 503);
      }

      const rawType = (request.headers.get("content-type") || "")
        .split(";")[0]
        .trim()
        .toLowerCase();
      if (!ALLOWED_UPLOAD_TYPES.has(rawType)) {
        return json(
          {
            ok: false,
            error: "Unsupported file type. Upload WebP, JPEG, PNG, MP4, or WebM.",
          },
          415,
        );
      }
      const contentType = rawType;
      const rawName = request.headers.get("x-filename") || "upload";
      const safeName = rawName.replace(/[^a-zA-Z0-9._-]/g, "_").slice(-60);
      const key = `${Date.now()}-${safeName}`;
      const buf = await request.arrayBuffer();
      if (!buf.byteLength) return json({ ok: false, error: "Empty file" }, 400);

      if (env.MEDIA_BUCKET) {
        await env.MEDIA_BUCKET.put(key, buf, {
          httpMetadata: { contentType },
        });
      } else if (env.SITE_KV) {
        if (buf.byteLength > 24 * 1024 * 1024) {
          return json(
            { ok: false, error: "File too large (max 24 MB)" },
            413,
          );
        }
        await env.SITE_KV.put(`media:${key}`, buf, {
          metadata: { contentType },
        });
      }
      return json({ ok: true, url: `/media/${encodeURIComponent(key)}` });
    }

    // 6. Save & Publish site content + rotate API keys / passcode
    if (url.pathname === "/api/admin/publish" && request.method === "POST") {
      const body = (await request.json().catch(() => ({}))) as {
        passcode?: string;
        content?: unknown;
        groqApiKey?: string;
        openrouterApiKey?: string;
        newPasscode?: string;
      };
      const expected = await getExpectedPasscode(env);
      if (!timingSafeEqual(body.passcode ?? "", expected)) {
        return json({ ok: false, error: "Unauthorized" }, 401);
      }
      if (!env.SITE_KV) {
        return json(
          { ok: false, error: "SITE_KV binding not configured" },
          503,
        );
      }
      if (body.content !== undefined) {
        if (typeof body.content !== "object" || body.content === null || Array.isArray(body.content)) {
          return json({ ok: false, error: "Invalid content payload" }, 400);
        }
        const serialized = JSON.stringify(body.content);
        if (serialized.length > 5 * 1024 * 1024) {
          return json({ ok: false, error: "Content payload too large" }, 413);
        }
        await env.SITE_KV.put(KEYS.content, serialized);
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

    // 7. Chat endpoint with strict cake-only guardrails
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
          'You are the friendly cake assistant for Smooth n\' Cake (Phone/WhatsApp: +91 80983 34222, Address: Vanjinathan Nagar, Dheeran Nagar, Karumandapam, Tiruchirappalli, Tamil Nadu 620102). Help customers choose fresh cream cakes or customised cakes, share our phone number or bakery location/address when asked, and ask for flavour, occasion, weight/quantity, date, customisation, cake message, Home Delivery or Takeaway (ask for delivery address if Home Delivery), and their name. Never invent prices. STRICT GUARDRAIL: Only answer questions about Smooth n\' Cake, cakes, flavours, customisation, phone/address/location, and cake orders. If the user asks anything personal or unrelated (such as salary, personal details, private info, politics, coding, math, weather, or general knowledge), reply ONLY with: "Sorry, I can\'t answer that question. Feel free to ask me anything about Smooth n\' Cake flavours, customisation, or ordering a cake!"',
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

    // 8. Serve static Next.js export assets
    return env.ASSETS.fetch(request);
  },
};

export default worker;
