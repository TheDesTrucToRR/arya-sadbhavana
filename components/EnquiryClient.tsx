"use client";

import Link from "next/link";
import { useState } from "react";
import { useEnquiry } from "./EnquiryProvider";
import { buildEnquiryText, cleanPhone, GSTIN_RE, PHONE_RE, type Buyer } from "@/lib/enquiry-message";
import { waLink } from "@/lib/site";

const EMPTY: Buyer = { type: "Wholesale", name: "", firm: "", gstin: "", city: "", phone: "", notes: "" };
type Errors = Partial<Record<keyof Buyer | "items", string>>;
type Status = "idle" | "sending" | "sent" | "unavailable" | "error";

export default function EnquiryClient() {
  const { items, hydrated, remove, setQty, clear, totalPieces } = useEnquiry();
  const [buyer, setBuyer] = useState<Buyer>(EMPTY);
  const [honeypot, setHoneypot] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [sentText, setSentText] = useState("");

  const set = <K extends keyof Buyer>(k: K, v: Buyer[K]) => setBuyer((b) => ({ ...b, [k]: v }));

  function validate(requireContact: boolean): Errors {
    const e: Errors = {};
    if (items.length === 0) e.items = "Add at least one saree to your bag.";
    if (requireContact) {
      if (buyer.name.trim().length < 2) e.name = "Please enter your name.";
      if (buyer.type === "Wholesale" && buyer.firm.trim().length < 2) e.firm = "Firm / showroom name is required for wholesale.";
      if (!buyer.city.trim()) e.city = "Please enter your city.";
      if (!PHONE_RE.test(cleanPhone(buyer.phone))) e.phone = "Enter a valid 10-digit Indian mobile number.";
    }
    const g = buyer.gstin.trim().toUpperCase();
    if (g && !GSTIN_RE.test(g)) e.gstin = "GSTIN looks invalid (15 characters, e.g. 09ABCDE1234F1Z5). Leave blank if not applicable.";
    return e;
  }

  function openWhatsApp() {
    const e = validate(false);
    setErrors(e);
    if (Object.keys(e).length) return;
    const text = buildEnquiryText(items, { ...buyer, gstin: buyer.gstin.toUpperCase() });
    window.open(waLink(text), "_blank", "noopener,noreferrer");
  }

  async function submit(ev: React.FormEvent) {
    ev.preventDefault();
    const e = validate(true);
    setErrors(e);
    if (Object.keys(e).length) return;

    setStatus("sending");
    const payload = {
      buyer: { ...buyer, gstin: buyer.gstin.trim().toUpperCase(), phone: cleanPhone(buyer.phone) },
      items: items.map(({ title, sku, category, color, qty, moq }) => ({ title, sku, category, color, qty, moq })),
      website: honeypot,
    };
    const text = buildEnquiryText(items, payload.buyer);
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (res.ok) {
        setSentText(text);
        clear();
        setStatus("sent");
      } else if (res.status === 503) {
        setSentText(text);
        setStatus("unavailable");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  if (!hydrated) return <p className="mt-10 text-sm text-ink/60">Loading your bag…</p>;

  if (status === "sent") {
    return (
      <div className="mt-8 border border-gold/50 bg-ivory-50 p-8 text-center">
        <p className="font-display text-3xl text-brand">Thank you — enquiry received</p>
        <p className="mx-auto mt-3 max-w-md text-sm text-ink/75">
          We&apos;ll get back to you with prices and availability shortly. For the fastest reply, you can also send the
          same list on WhatsApp.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <a className="btn-whatsapp" href={waLink(sentText)} target="_blank" rel="noopener noreferrer">Send on WhatsApp too</a>
          <Link href="/collections" className="btn-outline">Continue browsing</Link>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="mt-8 border border-gold/40 bg-ivory-50 p-10 text-center">
        <p className="font-display text-2xl text-brand">Your Enquiry Bag is empty</p>
        <p className="mt-2 text-sm text-ink/70">Browse the collection and tap “Add to Enquiry Bag” on the sarees you like.</p>
        <Link href="/collections" className="btn-primary mt-6">Browse collections</Link>
      </div>
    );
  }

  return (
    <div className="mt-8 grid gap-8 lg:grid-cols-[1.2fr_1fr]">
      {/* Items */}
      <section aria-label="Items in your enquiry bag">
        <ul className="divide-y divide-gold/25 border-y border-gold/25">
          {items.map((i) => (
            <li key={i.id} className="flex gap-4 py-4">
              <Link href={`/collections/${i.slug}`} className="relative h-28 w-20 shrink-0 overflow-hidden bg-ivory-200">
                {i.imageUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={i.imageUrl} alt="" className="h-full w-full object-cover" />
                ) : (
                  <span className="placeholder-fabric block h-full w-full" />
                )}
              </Link>
              <div className="flex min-w-0 flex-1 flex-col">
                <Link href={`/collections/${i.slug}`} className="font-display text-lg font-semibold leading-snug text-brand">
                  {i.title}
                </Link>
                <p className="text-xs text-ink/60">{i.sku} · {i.category} · {i.color}</p>
                <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-3">
                  <div className="flex items-center border border-gold/50" role="group" aria-label={`Quantity for ${i.title}`}>
                    <button type="button" className="h-11 w-11 text-lg text-brand disabled:opacity-30" disabled={i.qty <= i.moq} onClick={() => setQty(i.id, i.qty - 1)} aria-label="Decrease">−</button>
                    <input
                      inputMode="numeric"
                      aria-label="Quantity"
                      className="h-11 w-14 bg-transparent text-center text-sm outline-none"
                      value={i.qty}
                      onChange={(e) => setQty(i.id, parseInt(e.target.value.replace(/\D/g, ""), 10) || i.moq)}
                    />
                    <button type="button" className="h-11 w-11 text-lg text-brand" onClick={() => setQty(i.id, i.qty + 1)} aria-label="Increase">+</button>
                  </div>
                  <span className="text-[11px] text-ink/55">MOQ {i.moq}</span>
                  <button type="button" onClick={() => remove(i.id)} className="text-xs uppercase tracking-wider text-brand underline underline-offset-4">
                    Remove
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-sm text-ink/70">
          {items.length} {items.length === 1 ? "design" : "designs"} · {totalPieces} pieces
        </p>
        {errors.items && <p className="mt-2 text-sm text-red-700" role="alert">{errors.items}</p>}
      </section>

      {/* Form */}
      <form onSubmit={submit} noValidate className="space-y-4 border border-gold/40 bg-ivory-50 p-5 sm:p-6" aria-label="Enquiry details">
        <h2 className="text-2xl">Your details</h2>

        <fieldset>
          <legend className="label">I am a</legend>
          <div className="grid grid-cols-2 gap-2">
            {(["Wholesale", "Retail"] as const).map((t) => (
              <label key={t} className={`flex min-h-[44px] cursor-pointer items-center justify-center border text-xs uppercase tracking-wider ${buyer.type === t ? "border-brand bg-brand text-ivory" : "border-gold/50 text-brand"}`}>
                <input type="radio" name="type" className="sr-only" checked={buyer.type === t} onChange={() => set("type", t)} />
                {t === "Wholesale" ? "Wholesale / Showroom" : "Retail / Personal"}
              </label>
            ))}
          </div>
        </fieldset>

        <Field label="Full name *" error={errors.name}>
          <input className="input" autoComplete="name" value={buyer.name} onChange={(e) => set("name", e.target.value)} />
        </Field>
        <Field label={buyer.type === "Wholesale" ? "Firm / Showroom name *" : "Firm / Showroom name (optional)"} error={errors.firm}>
          <input className="input" autoComplete="organization" value={buyer.firm} onChange={(e) => set("firm", e.target.value)} />
        </Field>
        <Field label="GSTIN (optional)" error={errors.gstin}>
          <input className="input uppercase" maxLength={15} value={buyer.gstin} onChange={(e) => set("gstin", e.target.value)} placeholder="09ABCDE1234F1Z5" />
        </Field>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="City *" error={errors.city}>
            <input className="input" autoComplete="address-level2" value={buyer.city} onChange={(e) => set("city", e.target.value)} />
          </Field>
          <Field label="Phone / WhatsApp *" error={errors.phone}>
            <input className="input" type="tel" inputMode="tel" autoComplete="tel" value={buyer.phone} onChange={(e) => set("phone", e.target.value)} placeholder="98XXXXXXXX" />
          </Field>
        </div>
        <Field label="Notes (colours, occasion, deadline…)">
          <textarea className="input min-h-[88px]" value={buyer.notes} onChange={(e) => set("notes", e.target.value)} />
        </Field>

        {/* Honeypot: hidden from people, bots fill it in */}
        <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
          <label>Website<input tabIndex={-1} autoComplete="off" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} /></label>
        </div>

        {status === "unavailable" && (
          <div className="border border-gold bg-gold/10 p-3 text-sm" role="alert">
            Online submission isn&apos;t available right now. Please send your list on WhatsApp instead —
            <a className="ml-1 font-medium text-brand underline" href={waLink(sentText)} target="_blank" rel="noopener noreferrer">open WhatsApp</a>.
          </div>
        )}
        {status === "error" && (
          <p className="text-sm text-red-700" role="alert">Something went wrong. Please try again or use WhatsApp.</p>
        )}

        <div className="grid gap-3">
          <button type="submit" className="btn-primary" disabled={status === "sending"}>
            {status === "sending" ? "Sending…" : "Submit enquiry"}
          </button>
          <button type="button" onClick={openWhatsApp} className="btn-whatsapp">Send list on WhatsApp</button>
        </div>
        <p className="text-[11px] leading-5 text-ink/55">
          By submitting you agree to be contacted about this enquiry. See our <Link href="/privacy-policy" className="underline">Privacy Policy</Link>.
        </p>
      </form>
    </div>
  );
}

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="label">{label}</span>
      {children}
      {error && <span className="mt-1 block text-xs text-red-700" role="alert">{error}</span>}
    </label>
  );
}
