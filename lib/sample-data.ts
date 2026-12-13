import type { Saree } from "./types";

/**
 * Shown ONLY when Sanity isn't configured yet, so the site runs on first launch.
 * Once NEXT_PUBLIC_SANITY_PROJECT_ID is set, this file is never used.
 */
export const sampleSarees: Saree[] = [
  {
    _id: "sample-1", slug: "sample-maroon-kadhua-katan", sku: "AS-KTN-0001",
    title: "Maroon Kadhua Katan Silk Banarasi Saree", category: "Banarasi Katan Silk",
    color: "Maroon", zariType: "Pure Zari (Gold)", price: 18500, showPublicPrice: true, moq: 1,
    description: "Sample listing. Hand-woven kadhua motifs on pure katan silk with a rich gold zari pallu.",
    featured: true, images: [],
  },
  {
    _id: "sample-2", slug: "sample-ivory-organza", sku: "AS-ORG-0002",
    title: "Ivory Handwoven Organza Banarasi Saree", category: "Organza",
    color: "White / Ivory", zariType: "Antique Zari", price: null, showPublicPrice: false, moq: 6,
    description: "Sample listing. Airy organza with antique-zari jaal. Wholesale pricing on request.",
    featured: true, images: [],
  },
  {
    _id: "sample-3", slug: "sample-red-tissue", sku: "AS-TIS-0003",
    title: "Bridal Red Tissue Embroidered Saree", category: "Tissue Embroidered",
    color: "Red", zariType: "Tested Zari", price: 9200, showPublicPrice: true, moq: 2,
    description: "Sample listing. Tissue silk with fine embroidered border.", featured: true, images: [],
  },
  {
    _id: "sample-4", slug: "sample-green-georgette", sku: "AS-GEO-0004",
    title: "Emerald Green Georgette Banarasi Saree", category: "Georgette",
    color: "Green", zariType: "Copper Zari", price: null, showPublicPrice: false, moq: 10,
    description: "Sample listing. Light georgette with butidar weave.", featured: false, images: [],
  },
  {
    _id: "sample-5", slug: "sample-pink-katan", sku: "AS-KTN-0005",
    title: "Rani Pink Meenakari Katan Silk Saree", category: "Banarasi Katan Silk",
    color: "Pink", zariType: "Pure Zari (Silver)", price: null, showPublicPrice: false, moq: 4,
    description: "Sample listing. Meenakari border on a katan silk body.", featured: false, images: [],
  },
  {
    _id: "sample-6", slug: "sample-blue-organza", sku: "AS-ORG-0006",
    title: "Royal Blue Organza Saree with Zari Butis", category: "Organza",
    color: "Blue", zariType: "Imitation Zari", price: 6400, showPublicPrice: true, moq: 1,
    description: "Sample listing. Crisp organza with scattered zari butis.", featured: false, images: [],
  },
];
