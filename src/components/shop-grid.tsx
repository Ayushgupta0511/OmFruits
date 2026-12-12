"use client";

import { useMemo, useState } from "react";
import { useProducts } from "@/lib/catalog";
import { categories, type Category } from "@/lib/products";
import { whatsappLink } from "@/config/site";
import { FruitArt } from "./fruit-art";
import { Close, Search } from "./icons";
import { ProductCard } from "./product-card";

export function ShopGrid() {
  const products = useProducts();
  const [cat, setCat] = useState<Category | "all">("all");
  const [query, setQuery] = useState("");

  const counts = useMemo(() => {
    const c: Record<string, number> = { all: products.length };
    for (const p of products) c[p.category] = (c[p.category] ?? 0) + 1;
    return c;
  }, [products]);

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter(
      (p) =>
        (cat === "all" || p.category === cat) &&
        (!q ||
          [p.name, p.localName].some((s) => s.toLowerCase().includes(q))),
    );
  }, [cat, query, products]);

  return (
    <>
      <div className="sticky top-[76px] z-20 -mx-5 border-y border-line bg-paper/85 px-5 py-4 backdrop-blur-md">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1 sm:pb-0" role="tablist" aria-label="Categories">
            {categories.filter((c) => c.id === "all" || counts[c.id]).map((c) => (
              <button
                key={c.id}
                type="button"
                role="tab"
                aria-selected={cat === c.id}
                onClick={() => setCat(c.id)}
                className={`flex shrink-0 items-center gap-2 rounded-full border px-4 py-2.5 text-sm transition ${cat === c.id ? "border-ink bg-ink text-paper" : "border-line hover:border-ink"}`}
              >
                {c.label}
                <sup className={`text-[0.65rem] ${cat === c.id ? "text-butter" : "text-ink-soft"}`}>
                  {counts[c.id] ?? 0}
                </sup>
              </button>
            ))}
          </div>
          <label className="flex w-full items-center gap-2 rounded-full border border-line bg-cream px-4 focus-within:border-ink sm:w-72">
            <Search className="size-4 text-ink-soft" />
            <span className="sr-only">Search fruit</span>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search chiku, sitaphal, kiwi…"
              className="h-11 min-w-0 flex-1 bg-transparent outline-none placeholder:text-ink-soft/70"
            />
            {query && (
              <button type="button" onClick={() => setQuery("")} aria-label="Clear search">
                <Close className="size-4" />
              </button>
            )}
          </label>
        </div>
      </div>

      {shown.length === 0 ? (
        <div className="flex flex-col items-center py-28 text-center">
          <FruitArt kind="lemon" className="w-24 -rotate-12" />
          <p className="mt-6 font-display text-3xl">Nothing matches &ldquo;{query}&rdquo;</p>
          <p className="mt-2 text-ink-soft">
            We might still get it for you.{" "}
            <a
              className="text-mango-deep underline underline-offset-4"
              href={whatsappLink(`Hi Om Fruits! Do you have ${query}?`)}
              target="_blank"
              rel="noopener noreferrer"
            >
              Ask on WhatsApp
            </a>
          </p>
        </div>
      ) : (
        <div className="mt-12 grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((p) => (
            <ProductCard key={p.id} product={p} index={products.indexOf(p)} />
          ))}
        </div>
      )}
    </>
  );
}
