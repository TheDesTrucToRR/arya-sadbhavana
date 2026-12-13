import type { MetadataRoute } from "next";
import { getSarees } from "@/lib/sanity";
import { site } from "@/lib/site";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = site.url.replace(/\/$/, "");
  const staticPaths = ["", "/collections", "/about", "/contact", "/privacy-policy", "/terms-and-conditions", "/refund-cancellation-policy"];
  const sarees = await getSarees();
  return [
    ...staticPaths.map((p) => ({ url: `${base}${p}`, changeFrequency: "weekly" as const, priority: p === "" ? 1 : 0.6 })),
    ...sarees.map((s) => ({ url: `${base}/collections/${s.slug}`, changeFrequency: "weekly" as const, priority: 0.7 })),
  ];
}
