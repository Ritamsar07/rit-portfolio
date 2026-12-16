import * as z from "zod";
import { contactSchema } from "@/lib/contact-schema";

/**
 * Contact form endpoint.
 * - Validates with Zod (same schema as the form).
 * - Spam: honeypot field + minimum fill time + a small per-IP rate limit.
 * - Delivery: POSTs JSON to CONTACT_WEBHOOK_URL (Formspree, Make, Zapier, Slack…).
 *   Until that is configured it answers 503 honestly, and the form shows the
 *   email and WhatsApp alternatives instead of pretending the message was sent.
 */

const MIN_FILL_MS = 3000;
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > MAX_PER_WINDOW;
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return Response.json({ ok: false, fieldErrors: z.flattenError(parsed.error).fieldErrors }, { status: 422 });
  }
  const data = parsed.data;

  // Bots: filled the hidden field or submitted impossibly fast. Pretend success, drop it.
  const tooFast = typeof data.started_at === "number" && Date.now() - data.started_at < MIN_FILL_MS;
  if (data.company_url || tooFast) {
    return Response.json({ ok: true });
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (rateLimited(ip)) {
    return Response.json({ ok: false, error: "Too many messages. Please try again later or use email." }, { status: 429 });
  }

  const webhook = process.env.CONTACT_WEBHOOK_URL;
  if (!webhook) {
    return Response.json(
      { ok: false, error: "not-configured" },
      { status: 503 },
    );
  }

  const res = await fetch(webhook, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      name: data.name,
      email: data.email,
      website: data.website || "",
      service: data.service,
      message: data.message,
      submitted_at: new Date().toISOString(),
    }),
  }).catch(() => null);

  if (!res || !res.ok) {
    return Response.json({ ok: false, error: "delivery-failed" }, { status: 502 });
  }
  return Response.json({ ok: true });
}
