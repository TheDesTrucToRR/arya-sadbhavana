export const site = {
  brand: "Arya Sadbhavana",
  legalLine: "Arya Sadbhavana — An exclusive collection by Sadbhavana (Varanasi, Uttar Pradesh)",
  legalName: "Sadbhavana",
  email: "shah2000.samarth@gmail.com",
  phoneDisplay: "+91-6387311772",
  phoneTel: "+916387311772",
  whatsappNumber: "916387311772",
  city: "Varanasi",
  state: "Uttar Pradesh",
  country: "India",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://aryasadbhavana.in",
  gstin: process.env.NEXT_PUBLIC_GSTIN || "",
  address: process.env.NEXT_PUBLIC_BUSINESS_ADDRESS || "",
  instagram: process.env.NEXT_PUBLIC_INSTAGRAM_URL || "",
  hours: process.env.NEXT_PUBLIC_BUSINESS_HOURS || "11:00 AM – 9:00 PM",
  dispatchDays: "3–4 working days",
  policyUpdated: "12 December 2026",
} as const;

export const addressLine = site.address
  ? site.address
  : `${site.city}, ${site.state}, ${site.country}`;

export const waLink = (text?: string) =>
  `https://wa.me/${site.whatsappNumber}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

export const navLinks = [
  { href: "/collections", label: "Collections" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export const policyLinks = [
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact Us" },
  { href: "/privacy-policy", label: "Privacy Policy" },
  { href: "/terms-and-conditions", label: "Terms & Conditions" },
  { href: "/refund-cancellation-policy", label: "Refund & Cancellation" },
];
