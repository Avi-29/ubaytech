import { NextResponse, type NextRequest } from "next/server";
import { budgetOptions, serviceOptions, validateContact, type ContactInput } from "@/lib/contact";

/**
 * Contact form endpoint.
 * - Server-side validation and sanitisation
 * - Honeypot + minimum fill time for spam protection
 * - In-memory rate limiting per IP (per server instance)
 * - Delivery through Resend when RESEND_API_KEY and CONTACT_TO_EMAIL are set.
 *   Without them it returns 503, so the UI never claims a message was sent.
 */

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const MIN_FILL_MS = 3000;
const hits = new Map<string, number[]>();

function rateLimited(ip: string, now: number) {
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) {
    for (const [key, times] of hits) if (times.every((t) => now - t >= WINDOW_MS)) hits.delete(key);
  }
  return recent.length > MAX_PER_WINDOW;
}

function escapeHtml(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}

function label<T extends readonly { value: string; label: string }[]>(opts: T, v: string) {
  return opts.find((o) => o.value === v)?.label ?? v;
}

async function deliver(data: ContactInput) {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL || "Ubaytech Website <onboarding@resend.dev>";
  if (!apiKey || !to) return { ok: false as const, reason: "not_configured" as const };

  const rows: [string, string][] = [
    ["Name", data.name],
    ["Company", data.company || "—"],
    ["Email", data.email],
    ["Phone", data.phone || "—"],
    ["Service", label(serviceOptions, data.service)],
    ["Budget", label(budgetOptions, data.budget)],
  ];
  const html = `
    <h2 style="font-family:sans-serif">New project enquiry</h2>
    <table style="font-family:sans-serif;border-collapse:collapse">
      ${rows.map(([k, v]) => `<tr><td style="padding:4px 12px 4px 0;color:#666">${k}</td><td style="padding:4px 0">${escapeHtml(v)}</td></tr>`).join("")}
    </table>
    <h3 style="font-family:sans-serif">Project description</h3>
    <p style="font-family:sans-serif;white-space:pre-wrap">${escapeHtml(data.message)}</p>`;
  const text = `${rows.map(([k, v]) => `${k}: ${v}`).join("\n")}\n\n${data.message}`;

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from,
      to: to.split(",").map((s) => s.trim()),
      reply_to: data.email,
      subject: `Project enquiry: ${label(serviceOptions, data.service)} · ${data.name}${data.company ? ` (${data.company})` : ""}`,
      html,
      text,
    }),
    signal: AbortSignal.timeout(10_000),
  });
  if (!res.ok) {
    console.error("[contact] Resend error", res.status, await res.text().catch(() => ""));
    return { ok: false as const, reason: "delivery_failed" as const };
  }
  return { ok: true as const };
}

export async function POST(request: NextRequest) {
  const now = Date.now();
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || request.headers.get("x-real-ip") || "unknown";

  if (!(request.headers.get("content-type") ?? "").includes("application/json")) {
    return NextResponse.json({ error: "bad_request" }, { status: 415 });
  }

  let body: Record<string, unknown>;
  try {
    const parsed = await request.json();
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) throw new Error("invalid");
    body = parsed as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "bad_request" }, { status: 400 });
  }

  if (rateLimited(ip, now)) {
    return NextResponse.json({ error: "rate_limited" }, { status: 429 });
  }

  // Spam checks: a hidden field humans never fill, and a minimum time on the form.
  const startedAt = typeof body.startedAt === "number" ? body.startedAt : 0;
  if ((typeof body.website === "string" && body.website.length > 0) || !startedAt || now - startedAt < MIN_FILL_MS) {
    // Respond as success so bots learn nothing, but do not deliver.
    return NextResponse.json({ ok: true });
  }

  const { data, errors } = validateContact(body);
  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ error: "validation", fields: errors }, { status: 422 });
  }

  try {
    const result = await deliver(data);
    if (!result.ok) {
      return NextResponse.json({ error: result.reason }, { status: result.reason === "not_configured" ? 503 : 502 });
    }
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[contact] unexpected error", err);
    return NextResponse.json({ error: "delivery_failed" }, { status: 502 });
  }
}
