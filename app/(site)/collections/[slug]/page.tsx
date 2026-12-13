import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import AddToBag from "@/components/AddToBag";
import ZoomGallery, { type GalleryImage } from "@/components/ZoomGallery";
import { coverUrl, getSareeBySlug, getSarees, imageUrl } from "@/lib/sanity";
import { isSanityConfigured } from "@/sanity/env";
import { waLink } from "@/lib/site";

export const revalidate = 60;

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const all = await getSarees();
  return all.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const s = await getSareeBySlug(slug);
  if (!s) return { title: "Saree not found" };
  const cover = coverUrl(s, 1200, 1600);
  return {
    title: s.title,
    description: s.description?.slice(0, 160) || `${s.title} — ${s.category} by Arya Sadbhavana.`,
    openGraph: cover ? { images: [{ url: cover }] } : undefined,
  };
}

export default async function SareePage({ params }: Props) {
  const { slug } = await params;
  const s = await getSareeBySlug(slug);
  if (!s) notFound();

  const images: GalleryImage[] = isSanityConfigured
    ? s.images.map((im, i) => ({
        thumb: imageUrl(im, 160, 213),
        large: imageUrl(im, 1100, 1467),
        huge: imageUrl(im, 2400),
        alt: im.alt || `${s.title} — view ${i + 1}`,
      }))
    : [];

  const hasPrice = s.showPublicPrice && s.price != null;
  const specs: [string, string][] = [
    ["Fabric", s.category],
    ["Colour", s.color],
    ...(s.zariType ? ([["Zari", s.zariType]] as [string, string][]) : []),
    ["SKU", s.sku],
    ["Minimum order", `${s.moq} ${s.moq === 1 ? "piece" : "pieces"}`],
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: s.title,
    sku: s.sku,
    category: s.category,
    color: s.color,
    description: s.description,
    brand: { "@type": "Brand", name: "Arya Sadbhavana" },
    ...(hasPrice && {
      offers: { "@type": "Offer", priceCurrency: "INR", price: s.price, availability: "https://schema.org/InStock" },
    }),
  };

  return (
    <div className="container-x py-8 sm:py-12">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <nav aria-label="Breadcrumb" className="mb-6 text-xs uppercase tracking-wider text-ink/60">
        <Link href="/" className="hover:text-brand">Home</Link> /{" "}
        <Link href="/collections" className="hover:text-brand">Collections</Link> /{" "}
        <Link href={`/collections?category=${encodeURIComponent(s.category)}`} className="hover:text-brand">{s.category}</Link>
      </nav>

      <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
        <ZoomGallery images={images} fallbackLabel={s.category} />

        <div className="lg:sticky lg:top-32 lg:self-start">
          <p className="eyebrow">{s.category}</p>
          <h1 className="mt-2 text-3xl leading-tight sm:text-4xl">{s.title}</h1>

          <div className="mt-4">
            {hasPrice ? (
              <p className="font-display text-3xl font-semibold text-brand">
                ₹{s.price!.toLocaleString("en-IN")}
                <span className="ml-2 font-sans text-xs font-normal text-ink/55">per piece · GST as applicable</span>
              </p>
            ) : (
              <p className="text-sm font-medium uppercase tracking-luxe text-gold-700">Price on request — wholesale</p>
            )}
          </div>

          {s.description && <p className="mt-5 whitespace-pre-line text-[15px] leading-7 text-ink/85">{s.description}</p>}

          <dl className="mt-6 divide-y divide-gold/25 border-y border-gold/25 text-sm">
            {specs.map(([k, v]) => (
              <div key={k} className="flex justify-between gap-4 py-2.5">
                <dt className="text-ink/60">{k}</dt>
                <dd className="text-right font-medium text-brand">{v}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-6 space-y-3">
            <AddToBag saree={s} imageUrl={coverUrl(s)} size="lg" />
            <a
              className="btn-whatsapp w-full"
              target="_blank"
              rel="noopener noreferrer"
              href={waLink(`Hello Arya Sadbhavana, I'm interested in ${s.title} (SKU ${s.sku}). Please share ${hasPrice ? "availability" : "price and availability"}.`)}
            >
              {hasPrice ? "Ask on WhatsApp" : "Get a quote on WhatsApp"}
            </a>
          </div>
          <p className="mt-4 text-xs text-ink/55">
            Colours may vary slightly with screen settings. Handwoven pieces carry small natural variations.
          </p>
        </div>
      </div>
    </div>
  );
}
