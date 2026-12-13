import { createClient } from "next-sanity";
import { createImageUrlBuilder, type SanityImageSource } from "@sanity/image-url";
import { apiVersion, dataset, isSanityConfigured, projectId, readToken } from "@/sanity/env";
import { sampleSarees } from "./sample-data";
import type { Saree } from "./types";

const client = isSanityConfigured
  ? createClient({
      projectId,
      dataset,
      apiVersion,
      token: readToken || undefined,
      // Authenticated (private-dataset) reads cannot use the public CDN.
      useCdn: !readToken,
    })
  : null;

const builder = isSanityConfigured ? createImageUrlBuilder({ projectId, dataset }) : null;

export function urlFor(source: SanityImageSource) {
  if (!builder) throw new Error("Sanity is not configured");
  return builder.image(source);
}

/**
 * IMPORTANT: price is nulled in the query itself when showPublicPrice is false,
 * so wholesale prices never reach the browser, the HTML or the RSC payload.
 */
const PROJECTION = `{
  _id, title, "slug": slug.current, sku, category, color, zariType,
  "price": select(showPublicPrice == true => price, null),
  "showPublicPrice": coalesce(showPublicPrice, false),
  "moq": coalesce(moq, 1),
  description, "featured": coalesce(featured, false),
  "images": coalesce(images[]{ asset, alt, "lqip": asset->metadata.lqip,
    "width": asset->metadata.dimensions.width, "height": asset->metadata.dimensions.height }, [])
}`;

const REVALIDATE = { next: { revalidate: 60, tags: ["saree"] } };

export async function getSarees(): Promise<Saree[]> {
  if (!client) return sampleSarees;
  try {
    return await client.fetch<Saree[]>(
      `*[_type == "saree" && defined(slug.current)] | order(_createdAt desc) ${PROJECTION}`,
      {},
      REVALIDATE,
    );
  } catch (e) {
    console.error("Sanity fetch failed", e);
    return [];
  }
}

export async function getSareeBySlug(slug: string): Promise<Saree | null> {
  if (!client) return sampleSarees.find((s) => s.slug === slug) ?? null;
  try {
    return await client.fetch<Saree | null>(
      `*[_type == "saree" && slug.current == $slug][0] ${PROJECTION}`,
      { slug },
      REVALIDATE,
    );
  } catch (e) {
    console.error("Sanity fetch failed", e);
    return null;
  }
}

export function coverUrl(s: Saree, w = 800, h = 1067): string | null {
  const img = s.images?.[0];
  if (!img || !isSanityConfigured) return null;
  return urlFor(img).width(w).height(h).fit("crop").auto("format").quality(80).url();
}

export function imageUrl(img: Saree["images"][number], w: number, h?: number): string {
  let b = urlFor(img).width(w).auto("format").quality(85);
  if (h) b = b.height(h).fit("crop");
  return b.url();
}

/** Prepares serializable card data (resolved image URLs) for the client catalog. */
export function toCards(sarees: Saree[]) {
  return sarees.map((s) => ({
    ...s,
    coverSrc: coverUrl(s),
    secondSrc: s.images[1] && isSanityConfigured ? imageUrl(s.images[1], 800, 1067) : null,
  }));
}
