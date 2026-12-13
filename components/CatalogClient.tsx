"use client";

import { useDeferredValue, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import AddToBag from "./AddToBag";
import { Placeholder } from "./SareeCardParts";
import { COLOR_SWATCH, CATEGORIES, type Saree } from "@/lib/types";

/** Plain serializable shape the server component prepares for each card. */
export type CardData = Saree & { coverSrc: string | null; secondSrc: string | null };

type Sort = "new" | "price-asc" | "price-desc" | "moq";

export default function CatalogClient({
  sarees,
  initialCategory = "All",
}: {
  sarees: CardData[];
  initialCategory?: string;
}) {
  const [category, setCategory] = useState<string>(
    initialCategory === "All" || (CATEGORIES as readonly string[]).includes(initialCategory) ? initialCategory : "All",
  );
  const [color, setColor] = useState<string>("All");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<Sort>("new");
  const q = useDeferredValue(query.trim().toLowerCase());

  const colors = useMemo(() => Array.from(new Set(sarees.map((s) => s.color))).sort(), [sarees]);

  const filtered = useMemo(() => {
    let list = sarees.filter((s) => {
      if (category !== "All" && s.category !== category) return false;
      if (color !== "All" && s.color !== color) return false;
      if (q) {
        const hay = `${s.title} ${s.sku} ${s.color} ${s.category} ${s.zariType ?? ""}`.toLowerCase();
        return q.split(/\s+/).every((t) => hay.includes(t));
      }
      return true;
    });
    if (sort === "price-asc" || sort === "price-desc") {
      // Items with hidden price always sink to the bottom.
      const dir = sort === "price-asc" ? 1 : -1;
      list = [...list].sort((a, b) => {
        if (a.price == null && b.price == null) return 0;
        if (a.price == null) return 1;
        if (b.price == null) return -1;
        return (a.price - b.price) * dir;
      });
    } else if (sort === "moq") {
      list = [...list].sort((a, b) => a.moq - b.moq);
    }
    return list;
  }, [sarees, category, color, q, sort]);

  const filtersActive = category !== "All" || color !== "All" || q !== "";
  const reset = () => {
    setCategory("All");
    setColor("All");
    setQuery("");
  };

  return (
    <section id="catalog" aria-label="Saree catalogue">
      {/* Sticky filter bar */}
      <div className="sticky top-[57px] z-30 border-y border-gold/30 bg-ivory/95 backdrop-blur sm:top-[65px]">
        <div className="container-x space-y-3 py-3">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <label className="relative flex-1">
              <span className="sr-only">Search sarees</span>
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by name, SKU, colour, zari…"
                className="input pl-10"
              />
              <svg className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-brand/60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
            </label>
            <label className="sm:w-52">
              <span className="sr-only">Sort</span>
              <select value={sort} onChange={(e) => setSort(e.target.value as Sort)} className="input">
                <option value="new">Newest first</option>
                <option value="price-asc">Price: low to high</option>
                <option value="price-desc">Price: high to low</option>
                <option value="moq">Lowest MOQ</option>
              </select>
            </label>
          </div>

          <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:px-0" role="tablist" aria-label="Fabric">
            {["All", ...CATEGORIES].map((c) => (
              <button
                key={c}
                role="tab"
                aria-selected={category === c}
                onClick={() => setCategory(c)}
                className={`shrink-0 whitespace-nowrap border px-4 py-2 text-xs uppercase tracking-wider transition min-h-[40px] ${
                  category === c
                    ? "border-brand bg-brand text-ivory"
                    : "border-gold/50 bg-transparent text-brand hover:border-brand"
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="no-scrollbar -mx-4 flex items-center gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:px-0">
            <span className="shrink-0 text-[11px] uppercase tracking-wider text-ink/55">Colour</span>
            <button
              onClick={() => setColor("All")}
              className={`shrink-0 border px-3 py-1.5 text-xs min-h-[36px] ${color === "All" ? "border-brand bg-brand text-ivory" : "border-gold/50 text-brand"}`}
            >
              All
            </button>
            {colors.map((c) => (
              <button
                key={c}
                onClick={() => setColor(color === c ? "All" : c)}
                aria-pressed={color === c}
                title={c}
                className={`flex shrink-0 items-center gap-2 border px-3 py-1.5 text-xs min-h-[36px] ${
                  color === c ? "border-brand bg-brand text-ivory" : "border-gold/50 text-brand hover:border-brand"
                }`}
              >
                <span
                  className="inline-block h-3.5 w-3.5 rounded-full border border-black/20"
                  style={{ background: COLOR_SWATCH[c] ?? "#8C8A8B" }}
                />
                {c}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="container-x py-6">
        <div className="mb-4 flex items-center justify-between text-sm text-ink/70" aria-live="polite">
          <span>
            {filtered.length} {filtered.length === 1 ? "design" : "designs"}
          </span>
          {filtersActive && (
            <button onClick={reset} className="text-brand underline underline-offset-2">
              Clear filters
            </button>
          )}
        </div>

        {filtered.length === 0 ? (
          <div className="border border-gold/40 bg-ivory-50 p-10 text-center">
            <p className="font-display text-2xl text-brand">No designs match these filters</p>
            <p className="mt-2 text-sm text-ink/70">
              Try a different colour, or send us a requirement — we weave to order too.
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-3">
              <button onClick={reset} className="btn-outline">Clear filters</button>
              <Link href="/contact" className="btn-primary">Ask us</Link>
            </div>
          </div>
        ) : (
          <ul className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
            {filtered.map((s, i) => (
              <li key={s._id}>
                <Card s={s} priority={i < 4} />
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}

function Card({ s, priority }: { s: CardData; priority: boolean }) {
  return (
    <article className="group flex h-full flex-col bg-ivory-50 shadow-[0_1px_0_0_rgba(184,146,58,.35)]">
      <Link href={`/collections/${s.slug}`} className="relative block aspect-[3/4] overflow-hidden bg-ivory-200">
        {s.coverSrc ? (
          <>
            <Image
              src={s.coverSrc}
              alt={s.images[0]?.alt || s.title}
              fill
              priority={priority}
              sizes="(min-width:1024px) 25vw, (min-width:768px) 33vw, 50vw"
              placeholder={s.images[0]?.lqip ? "blur" : "empty"}
              blurDataURL={s.images[0]?.lqip}
              className={`object-cover transition duration-500 ${s.secondSrc ? "group-hover:opacity-0" : "group-hover:scale-105"}`}
            />
            {s.secondSrc && (
              <Image
                src={s.secondSrc}
                alt=""
                fill
                sizes="(min-width:1024px) 25vw, (min-width:768px) 33vw, 50vw"
                className="object-cover opacity-0 transition duration-500 group-hover:opacity-100"
              />
            )}
          </>
        ) : (
          <Placeholder label={s.category} />
        )}
        <span className="absolute left-2 top-2 bg-brand/90 px-2 py-1 text-[10px] uppercase tracking-wider text-ivory">
          {s.category}
        </span>
      </Link>
      <div className="flex flex-1 flex-col gap-1.5 p-3 sm:p-4">
        <Link href={`/collections/${s.slug}`}>
          <h3 className="line-clamp-2 min-h-[2.6em] font-display text-[17px] font-semibold leading-snug text-brand sm:text-lg">
            {s.title}
          </h3>
        </Link>
        <p className="text-xs text-ink/60">
          {s.color}
          {s.zariType ? ` · ${s.zariType}` : ""}
        </p>
        <div className="mt-1 flex items-baseline justify-between">
          {s.showPublicPrice && s.price != null ? (
            <span className="font-display text-xl font-semibold text-brand">₹{s.price.toLocaleString("en-IN")}</span>
          ) : (
            <span className="text-xs font-medium uppercase tracking-wider text-gold-700">Price on request</span>
          )}
          <span className="text-[11px] text-ink/55">MOQ {s.moq}</span>
        </div>
        <p className="text-[11px] text-ink/45">SKU {s.sku}</p>
        <div className="mt-auto pt-2">
          <AddToBag saree={s} imageUrl={s.coverSrc} />
        </div>
      </div>
    </article>
  );
}
