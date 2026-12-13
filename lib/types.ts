export type SareeImageRef = {
  asset: { _ref: string; _type: "reference" };
  alt?: string;
  lqip?: string;
  width?: number;
  height?: number;
};

export type Saree = {
  _id: string;
  title: string;
  slug: string;
  sku: string;
  category: string;
  color: string;
  zariType?: string;
  /** Always null unless showPublicPrice is true (enforced in the GROQ query). */
  price: number | null;
  showPublicPrice: boolean;
  moq: number;
  description?: string;
  featured?: boolean;
  images: SareeImageRef[];
};

export const CATEGORIES = [
  "Banarasi Katan Silk",
  "Organza",
  "Tissue Embroidered",
  "Georgette",
] as const;

/** Swatch colours for the filter dots. Unknown colours fall back to grey. */
export const COLOR_SWATCH: Record<string, string> = {
  Red: "#B3122B",
  Maroon: "#6B1428",
  Pink: "#E07A9B",
  Orange: "#E0762B",
  Yellow: "#E8C547",
  Gold: "#B8923A",
  Green: "#2F6B4A",
  Blue: "#274C8A",
  Purple: "#6B3A7D",
  Black: "#1E1A1B",
  "White / Ivory": "#F5EEDC",
  Grey: "#8C8A8B",
  Beige: "#D9C3A0",
  Multicolor: "conic-gradient(#B3122B,#E8C547,#2F6B4A,#274C8A,#B3122B)",
};
