import Link from "next/link";
import CatalogClient from "@/components/CatalogClient";
import { getSarees, toCards } from "@/lib/sanity";
import { CATEGORIES } from "@/lib/types";
import { site } from "@/lib/site";

export const revalidate = 60;

const BLURBS: Record<string, string> = {
  "Banarasi Katan Silk": "Pure katan, kadhua & meenakari",
  Organza: "Airy, handwoven, zari-rich",
  "Tissue Embroidered": "Lustrous tissue, fine embroidery",
  Georgette: "Soft fall, everyday luxury",
};

export default async function HomePage() {
  const cards = toCards(await getSarees());

  return (
    <>
      {/* Hero */}
      <section className="motif-bg relative overflow-hidden text-ivory">
        <div className="zari-border" />
        <div className="container-x grid items-center gap-8 py-14 sm:py-20 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <p className="eyebrow !text-gold-300">Varanasi · Handwoven since generations</p>
            <h1 className="mt-4 font-display text-4xl font-semibold leading-[1.05] !text-ivory sm:text-6xl">
              {site.brand}
              <span className="mt-2 block text-2xl font-medium italic !text-gold-300 sm:text-3xl">
                Banarasi sarees, straight from the loom
              </span>
            </h1>
            <p className="mt-5 max-w-xl text-[15px] leading-7 text-ivory/80">
              Katan silk, organza, tissue and georgette — woven in Varanasi with real zari and finished with care.
              Buy a single piece, or build a wholesale lot for your showroom.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href="#catalog" className="btn-gold">Browse the collection</a>
              <Link href="/enquiry" className="btn-outline !border-ivory !text-ivory hover:!bg-ivory hover:!text-brand">
                Wholesale enquiry
              </Link>
            </div>
          </div>

          <ul className="grid grid-cols-2 gap-3">
            {CATEGORIES.map((c) => (
              <li key={c}>
                <Link
                  href={`/collections?category=${encodeURIComponent(c)}`}
                  className="group block h-full border border-gold/50 bg-brand-900/50 p-4 backdrop-blur transition hover:border-gold hover:bg-brand-900/80"
                >
                  <p className="font-display text-xl font-semibold !text-ivory">{c}</p>
                  <p className="mt-1 text-xs text-ivory/70">{BLURBS[c]}</p>
                  <span className="mt-3 inline-block text-[11px] uppercase tracking-luxe text-gold-300 group-hover:text-gold">
                    Explore →
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="zari-border" />
      </section>

      {/* Trust strip */}
      <section className="border-b border-gold/30 bg-ivory-100">
        <ul className="container-x grid grid-cols-2 gap-4 py-5 text-center text-xs uppercase tracking-wider text-brand sm:grid-cols-4">
          <li>Direct from weavers</li>
          <li>Real zari options</li>
          <li>Wholesale &amp; retail</li>
          <li>Pan-India dispatch</li>
        </ul>
      </section>

      <div className="container-x pt-12 text-center">
        <p className="eyebrow">The Collection</p>
        <h2 className="mt-2 text-3xl sm:text-4xl">Find your drape</h2>
        <p className="mx-auto mt-3 max-w-xl text-sm text-ink/70">
          Filter by fabric or colour, tap any saree to zoom into the weave, and add favourites to your Enquiry Bag —
          we&apos;ll reply with prices and availability.
        </p>
      </div>

      <div className="mt-8">
        <CatalogClient sarees={cards} />
      </div>
    </>
  );
}
