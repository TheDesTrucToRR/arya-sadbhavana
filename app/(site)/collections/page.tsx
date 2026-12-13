import type { Metadata } from "next";
import CatalogClient from "@/components/CatalogClient";
import { getSarees, toCards } from "@/lib/sanity";

export const revalidate = 60;
export const metadata: Metadata = {
  title: "Collections",
  description: "Banarasi Katan Silk, Organza, Tissue Embroidered and Georgette sarees — filter by fabric and colour.",
};

export default async function CollectionsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;
  const cards = toCards(await getSarees());

  return (
    <>
      <section className="border-b border-gold/30 bg-ivory-100 py-10 text-center">
        <p className="eyebrow">Arya Sadbhavana</p>
        <h1 className="mt-2 text-4xl">Collections</h1>
        <p className="mx-auto mt-3 max-w-xl px-4 text-sm text-ink/70">
          Every saree is woven in Varanasi. Prices marked “on request” are wholesale lots — add them to your Enquiry
          Bag and we&apos;ll quote.
        </p>
      </section>
      {/* key forces a fresh filter state when the ?category= link changes */}
      <CatalogClient key={category ?? "all"} sarees={cards} initialCategory={category ?? "All"} />
    </>
  );
}
