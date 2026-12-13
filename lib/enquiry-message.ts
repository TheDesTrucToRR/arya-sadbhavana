export type BagItem = {
  id: string;
  slug: string;
  title: string;
  sku: string;
  category: string;
  color: string;
  moq: number;
  qty: number;
  imageUrl?: string | null;
};

export type Buyer = {
  type: "Wholesale" | "Retail";
  name: string;
  firm: string;
  gstin: string;
  city: string;
  phone: string;
  notes: string;
};

export function buildEnquiryText(items: BagItem[], buyer: Partial<Buyer>, brand = "Arya Sadbhavana") {
  const lines: string[] = [`*New ${buyer.type ?? ""} Enquiry — ${brand}*`.replace("  ", " ")];
  const meta: [string, string | undefined][] = [
    ["Name", buyer.name],
    ["Firm / Showroom", buyer.firm],
    ["GSTIN", buyer.gstin],
    ["City", buyer.city],
    ["Phone", buyer.phone],
  ];
  for (const [k, v] of meta) if (v && v.trim()) lines.push(`${k}: ${v.trim()}`);
  const total = items.reduce((n, i) => n + i.qty, 0);
  lines.push("", `*Items (${items.length} designs, ${total} pcs)*`);
  items.forEach((i, n) => {
    lines.push(`${n + 1}. ${i.title}`);
    lines.push(`   SKU: ${i.sku} | ${i.category} | ${i.color} | Qty: ${i.qty} (MOQ ${i.moq})`);
  });
  if (buyer.notes && buyer.notes.trim()) lines.push("", `Notes: ${buyer.notes.trim()}`);
  lines.push("", "Please share price / availability. Thank you.");
  return lines.join("\n");
}

export const PHONE_RE = /^(?:\+?91)?[6-9]\d{9}$/;
export const GSTIN_RE = /^\d{2}[A-Z]{5}\d{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/;
export const cleanPhone = (p: string) => p.replace(/[\s\-()]/g, "");
