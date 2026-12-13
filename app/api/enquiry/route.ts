import { NextResponse } from "next/server";
import { buildEnquiryText, cleanPhone, GSTIN_RE, PHONE_RE, type BagItem, type Buyer } from "@/lib/enquiry-message";

export const runtime = "nodejs";

type Body = {
  buyer?: Partial<Buyer>;
  items?: Pick<BagItem, "title" | "sku" | "category" | "color" | "qty" | "moq">[];
  website?: string;
};

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c] as string);
const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function POST(req: Request) {
  let body: Body;
  try {
    body = (await req.json()) as Body;
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  // Honeypot: pretend success so bots don't retry.
  if (body.website) return NextResponse.json({ ok: true });

  const b = body.buyer ?? {};
  const buyer: Buyer = {
    type: b.type === "Retail" ? "Retail" : "Wholesale",
    name: str(b.name, 100),
    firm: str(b.firm, 120),
    gstin: str(b.gstin, 15).toUpperCase(),
    city: str(b.city, 80),
    phone: cleanPhone(str(b.phone, 20)),
    notes: str(b.notes, 1000),
  };

  const items = (Array.isArray(body.items) ? body.items : []).slice(0, 100).map((i) => ({
    id: "",
    slug: "",
    title: str(i.title, 160),
    sku: str(i.sku, 60),
    category: str(i.category, 60),
    color: str(i.color, 40),
    moq: Math.max(1, Math.floor(Number(i.moq)) || 1),
    qty: Math.max(1, Math.min(100000, Math.floor(Number(i.qty)) || 1)),
  })) as BagItem[];

  if (buyer.name.length < 2 || !buyer.city || !PHONE_RE.test(buyer.phone) || items.length === 0) {
    return NextResponse.json({ error: "Missing or invalid fields" }, { status: 400 });
  }
  if (buyer.type === "Wholesale" && buyer.firm.length < 2) {
    return NextResponse.json({ error: "Firm name required" }, { status: 400 });
  }
  if (buyer.gstin && !GSTIN_RE.test(buyer.gstin)) {
    return NextResponse.json({ error: "Invalid GSTIN" }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.ENQUIRY_TO_EMAIL;
  if (!apiKey || !to) {
    // Not configured: tell the client so it can offer the WhatsApp fallback.
    console.warn("Enquiry received but RESEND_API_KEY / ENQUIRY_TO_EMAIL not set");
    return NextResponse.json({ error: "Email delivery not configured" }, { status: 503 });
  }

  const text = buildEnquiryText(items, buyer).replace(/\*/g, "");
  const rows = items
    .map(
      (i, n) =>
        `<tr><td>${n + 1}</td><td>${esc(i.title)}</td><td>${esc(i.sku)}</td><td>${esc(i.category)}</td><td>${esc(i.color)}</td><td style="text-align:right">${i.qty}</td><td style="text-align:right">${i.moq}</td></tr>`,
    )
    .join("");
  const html = `<div style="font-family:Arial,sans-serif;font-size:14px;color:#222">
    <h2 style="color:#0B4F4C">New ${buyer.type} enquiry</h2>
    <p><b>${esc(buyer.name)}</b>${buyer.firm ? ` — ${esc(buyer.firm)}` : ""}<br/>
    ${esc(buyer.city)} · <a href="tel:${esc(buyer.phone)}">${esc(buyer.phone)}</a>${buyer.gstin ? `<br/>GSTIN: ${esc(buyer.gstin)}` : ""}</p>
    <table cellpadding="6" cellspacing="0" border="1" style="border-collapse:collapse;border-color:#ddd">
      <tr style="background:#f6efe0"><th>#</th><th>Saree</th><th>SKU</th><th>Fabric</th><th>Colour</th><th>Qty</th><th>MOQ</th></tr>${rows}
    </table>
    ${buyer.notes ? `<p><b>Notes:</b> ${esc(buyer.notes)}</p>` : ""}
  </div>`;

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.ENQUIRY_FROM_EMAIL || "Arya Sadbhavana <onboarding@resend.dev>",
        to: [to],
        reply_to: undefined,
        subject: `[Enquiry] ${buyer.type} — ${buyer.name}${buyer.firm ? ` (${buyer.firm})` : ""}, ${buyer.city}`,
        html,
        text,
      }),
    });
    if (!res.ok) {
      console.error("Resend error", res.status, await res.text());
      return NextResponse.json({ error: "Email provider error" }, { status: 502 });
    }
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error("Enquiry send failed", e);
    return NextResponse.json({ error: "Send failed" }, { status: 502 });
  }
}
