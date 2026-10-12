import nodemailer from "nodemailer";
import { contactSchema, type ContactData } from "@/lib/contact-schema";
import { rateLimit } from "@/lib/rate-limit";
import { site } from "@/content/site";

// Plain Node runtime: works on Vercel, Hostinger and any `next start` server.
export const runtime = "nodejs";

const escape = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

function clientIp(req: Request) {
  const fwd = req.headers.get("x-forwarded-for");
  return fwd?.split(",")[0]?.trim() || req.headers.get("x-real-ip") || "unknown";
}

function getTransport() {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) return null;
  const port = Number(SMTP_PORT || 465);
  return nodemailer.createTransport({
    host: SMTP_HOST,
    port,
    secure: port === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });
}

function render(d: ContactData) {
  const rows: [string, string | undefined][] = [
    ["Name", d.name],
    ["Email", d.email],
    ["Phone", d.phone],
    ["Event type", d.eventType],
    ["City", d.city || undefined],
    ["Tentative date", d.date || undefined],
    ["Approx. guests", d.guests || undefined],
    ["Budget (PKR)", d.budget || undefined],
  ];
  const filled = rows.filter((r): r is [string, string] => Boolean(r[1]));
  const text = [...filled.map(([k, v]) => `${k}: ${v}`), "", d.message || "(no message)"].join("\n");
  const html = `
    <div style="font-family:Arial,sans-serif;color:#1e1e1e">
      <h2 style="background:#ffed00;display:inline-block;padding:4px 10px">New event inquiry</h2>
      <table cellpadding="6" style="border-collapse:collapse">
        ${filled.map(([k, v]) => `<tr><td style="color:#555">${k}</td><td><strong>${escape(v)}</strong></td></tr>`).join("")}
      </table>
      <p style="white-space:pre-wrap;border-left:4px solid #a24ae9;padding-left:12px">${escape(d.message || "(no message)")}</p>
    </div>`;
  return { text, html };
}

export async function POST(req: Request) {
  const limit = rateLimit(clientIp(req));
  if (!limit.ok) {
    return Response.json(
      { error: "Too many messages in a short time. Please try again in a few minutes, or WhatsApp us." },
      { status: 429, headers: { "Retry-After": String(limit.retryAfter) } },
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    // A filled honeypot means a bot: pretend success so it doesn't retry.
    if (parsed.error.issues.some((i) => i.path[0] === "website")) return Response.json({ ok: true });
    const fields: Record<string, string> = {};
    for (const i of parsed.error.issues) fields[String(i.path[0])] ??= i.message;
    return Response.json({ error: "Please check the highlighted fields.", fields }, { status: 422 });
  }

  const transport = getTransport();
  if (!transport) {
    console.error("[contact] SMTP is not configured (SMTP_HOST / SMTP_USER / SMTP_PASS).");
    return Response.json(
      { error: `Our inbox isn't connected yet. Please email ${site.email} or WhatsApp us.` },
      { status: 503 },
    );
  }

  const d = parsed.data;
  const { text, html } = render(d);
  try {
    await transport.sendMail({
      from: `"${site.name} website" <${process.env.SMTP_USER}>`,
      to: process.env.CONTACT_TO || site.email,
      replyTo: `"${d.name.replace(/"/g, "")}" <${d.email}>`,
      subject: `New inquiry: ${d.eventType}${d.city ? ` in ${d.city}` : ""} from ${d.name}`,
      text,
      html,
    });
  } catch (err) {
    console.error("[contact] sendMail failed", err);
    return Response.json(
      { error: `We couldn't send that just now. Please email ${site.email} or WhatsApp us.` },
      { status: 502 },
    );
  }

  return Response.json({ ok: true });
}
