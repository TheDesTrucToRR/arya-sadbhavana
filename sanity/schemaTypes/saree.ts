import { defineArrayMember, defineField, defineType } from "sanity";

export const CATEGORIES = [
  "Banarasi Katan Silk",
  "Organza",
  "Tissue Embroidered",
  "Georgette",
] as const;

export const COLORS = [
  "Red", "Maroon", "Pink", "Orange", "Yellow", "Gold", "Green", "Blue",
  "Purple", "Black", "White / Ivory", "Grey", "Beige", "Multicolor",
];

export const ZARI_TYPES = [
  "Pure Zari (Gold)",
  "Pure Zari (Silver)",
  "Antique Zari",
  "Tested Zari",
  "Copper Zari",
  "Imitation Zari",
  "No Zari",
];

const toOptions = (list: readonly string[]) => list.map((v) => ({ title: v, value: v }));

export const saree = defineType({
  name: "saree",
  title: "Saree",
  type: "document",
  groups: [
    { name: "details", title: "Details", default: true },
    { name: "pricing", title: "Pricing & MOQ" },
    { name: "media", title: "Images" },
  ],
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      group: "details",
      description: "e.g. Maroon Kadhua Katan Silk Banarasi Saree",
      validation: (r) => r.required().min(5).max(120),
    }),
    defineField({
      name: "slug",
      title: "URL slug",
      type: "slug",
      group: "details",
      options: { source: "title", maxLength: 96 },
      validation: (r) => r.required(),
    }),
    defineField({
      name: "sku",
      title: "SKU",
      type: "string",
      group: "details",
      description: "Unique design code, e.g. AS-KTN-0042. Used by the bulk-sync script as the key.",
      validation: (r) => r.required().regex(/^[A-Za-z0-9\-_]+$/, { name: "sku", invert: false }).error("Use letters, numbers, - or _ only"),
    }),
    defineField({
      name: "category",
      title: "Category",
      type: "string",
      group: "details",
      options: { list: toOptions(CATEGORIES), layout: "radio" },
      validation: (r) => r.required(),
    }),
    defineField({
      name: "color",
      title: "Color",
      type: "string",
      group: "details",
      options: { list: toOptions(COLORS), layout: "dropdown" },
      validation: (r) => r.required(),
    }),
    defineField({
      name: "zariType",
      title: "Zari Type",
      type: "string",
      group: "details",
      options: { list: toOptions(ZARI_TYPES), layout: "dropdown" },
    }),
    defineField({
      name: "description",
      title: "Description",
      type: "text",
      rows: 5,
      group: "details",
      description: "Weave, motif, blouse piece, length, care notes.",
    }),
    defineField({
      name: "showPublicPrice",
      title: "Show price publicly?",
      type: "boolean",
      group: "pricing",
      description: "OFF = wholesale-only. The price is hidden from the website and visitors see “Price on request”.",
      initialValue: false,
    }),
    defineField({
      name: "price",
      title: "Price (₹)",
      type: "number",
      group: "pricing",
      description: "Per piece, in rupees. Only shown on the website if the toggle above is ON.",
      validation: (r) =>
        r.min(0).custom((value, ctx) => {
          const doc = ctx.document as { showPublicPrice?: boolean } | undefined;
          if (doc?.showPublicPrice && (value === undefined || value === null)) {
            return "Enter a price, or switch off “Show price publicly”.";
          }
          return true;
        }),
    }),
    defineField({
      name: "moq",
      title: "Minimum Order Quantity (MOQ)",
      type: "number",
      group: "pricing",
      description: "Minimum pieces per enquiry/order. Use 1 for retail.",
      initialValue: 1,
      validation: (r) => r.required().integer().min(1),
    }),
    defineField({
      name: "featured",
      title: "Feature on homepage",
      type: "boolean",
      group: "pricing",
      initialValue: false,
    }),
    defineField({
      name: "images",
      title: "Images",
      type: "array",
      group: "media",
      description: "First image is the cover. Upload the largest original you have — the site resizes automatically. Add a full-drape shot, a pallu shot, a border close-up and a texture close-up.",
      of: [
        defineArrayMember({
          type: "image",
          options: { hotspot: true },
          fields: [
            defineField({ name: "alt", type: "string", title: "Alt text (e.g. “Pallu with kadhua motifs”)" }),
          ],
        }),
      ],
      validation: (r) => r.required().min(1).max(10),
    }),
  ],
  orderings: [
    { title: "Newest first", name: "newest", by: [{ field: "_createdAt", direction: "desc" }] },
    { title: "SKU", name: "sku", by: [{ field: "sku", direction: "asc" }] },
  ],
  preview: {
    select: { title: "title", sku: "sku", category: "category", media: "images.0", pub: "showPublicPrice" },
    prepare({ title, sku, category, media, pub }) {
      return {
        title,
        subtitle: `${sku ?? "no SKU"} · ${category ?? "—"} · ${pub ? "price public" : "wholesale"}`,
        media,
      };
    },
  },
});
