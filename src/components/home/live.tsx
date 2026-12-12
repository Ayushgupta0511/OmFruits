"use client";
import Link from "next/link";
import { whatsappLink } from "@/config/site";
import { useProducts } from "@/lib/catalog";
import { formatRange, type Product } from "@/lib/products";
import { FruitArt } from "../fruit-art";
import { WhatsApp } from "../icons";
import { ProductCard } from "../product-card";

/** In stock first, then "fresh today", then fruit with a photo. Sheet order otherwise. */
function featured(products: Product[]) {
  const score = (p: Product) => (p.inStock ? 4 : 0) + (p.badge === "fresh" ? 2 : 0) + (p.image ? 1 : 0);
  return products
    .map((p, i) => ({ p, i }))
    .sort((a, b) => score(b.p) - score(a.p) || a.i - b.i)
    .map(({ p }) => p);
}

/** Little sticker on the hero: today's fresh pick, straight from the sheet. */
export function FreshSticker() {
  const pick = featured(useProducts())[0];
  if (!pick) return null;
  const o = pick.options[0];
  return (
    <Link
      href="/shop"
      className="group absolute -bottom-7 right-4 flex -rotate-3 items-center gap-3 rounded-2xl border border-line bg-cream p-3 pr-5 shadow-[0_20px_40px_-20px_rgb(26_42_29/0.5)] transition hover:rotate-0 sm:-right-6"
    >
      <span className="grid size-12 place-items-center rounded-xl bg-butter">
        <FruitArt kind={pick.fruit} className="w-9" />
      </span>
      <span>
        <span className="block text-[0.7rem] uppercase tracking-[0.18em] text-ink-soft">
          {pick.badge === "fresh" ? "Fresh today" : "On the shelf"}
        </span>
        <span className="font-display text-lg leading-tight">
          {pick.title}, {formatRange(o.price, o.priceMax)}
        </span>
      </span>
    </Link>
  );
}

/** The first few fruits on the home page, plus the "ask us" card. */
export function FeaturedGrid() {
  const products = featured(useProducts()).slice(0, 6);
  return (
    <div className="mt-14 grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
      {products.map((p, i) => (
        <div key={p.id} className={`reveal ${i % 3 === 1 ? "lg:translate-y-16" : ""}`}>
          <ProductCard product={p} index={i} />
        </div>
      ))}
      <div className={`reveal ${products.length % 3 === 1 ? "lg:translate-y-16" : ""}`}>
        <a
          href={whatsappLink("Hi Om Fruits! Can you get me ")}
          target="_blank"
          rel="noopener noreferrer"
          className="group relative flex aspect-[4/5] flex-col justify-between overflow-hidden rounded-[2rem] border-2 border-dashed border-ink/25 p-8 transition hover:border-solid hover:border-ink hover:bg-cream"
        >
          <FruitArt kind="kiwi" className="absolute -right-10 -top-10 w-44 opacity-90 transition-transform duration-[1.5s] ease-[var(--ease-soft)] group-hover:rotate-90" />
          <span className="font-hand text-3xl text-leaf">psst&hellip;</span>
          <span>
            <span className="block font-display text-4xl leading-[1.02]">
              Looking for something we don&rsquo;t list?
            </span>
            <span className="mt-4 inline-flex items-center gap-2 text-ink-soft">
              <WhatsApp className="text-[#1f8f4e]" /> Ask us and we&rsquo;ll find it at the mandi
            </span>
          </span>
        </a>
      </div>
    </div>
  );
}
