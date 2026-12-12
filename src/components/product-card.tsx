"use client";

import Image from "next/image";
import { useState } from "react";
import { addToCart, setQty, showToast, useQtyInCart } from "@/lib/cart";
import { badgeLabel, formatRange, type Product } from "@/lib/products";
import { useHydrated } from "@/lib/store";
import { FruitArt } from "./fruit-art";
import { Leaf, Plus } from "./icons";
import { QtyStepper } from "./qty-stepper";

export function ProductCard({
  product,
  index,
  sizes = "(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 92vw",
}: {
  product: Product;
  index: number;
  sizes?: string;
}) {
  const [optionId, setOptionId] = useState(
    product.options[0].id,
  );
  const option = product.options.find((o) => o.id === optionId)!;
  const qtyInCart = useQtyInCart(product.id, optionId);
  const hydrated = useHydrated();
  const qty = hydrated ? qtyInCart : 0;
  const soldOut = !product.inStock;

  const add = () => {
    addToCart(product.id, option.id);
    showToast(product.name, `${option.label} added`);
  };

  return (
    <article className="group relative flex flex-col">
      <div
        className="relative aspect-[4/5] overflow-hidden rounded-[2rem]"
        style={{ background: product.tint }}
      >
        {product.image ? (
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes={sizes}
            className={`object-cover transition-transform duration-[1.2s] ease-[var(--ease-soft)] group-hover:scale-[1.06] ${soldOut ? "grayscale-[0.7]" : ""}`}
          />
        ) : (
          <div className={`absolute inset-0 grid place-items-center ${soldOut ? "grayscale-[0.7]" : ""}`}>
            <FruitArt
              kind={product.fruit}
              className="w-1/2 -rotate-6 transition-transform duration-[1.2s] ease-[var(--ease-soft)] group-hover:rotate-6 group-hover:scale-110"
            />
          </div>
        )}
        <div className="absolute inset-x-0 top-0 flex items-start justify-between p-4">
          <div className="flex flex-col items-start gap-1.5">
            {product.badge && !soldOut && (
              <span
                className={`rounded-full px-3 py-1 text-xs font-medium tracking-wide ${product.badge === "seasonal" ? "bg-butter text-ink" : "bg-paper text-leaf"}`}
              >
                {product.badge === "seasonal" ? "☀ " : "● "}
                {badgeLabel[product.badge]}
              </span>
            )}
            {soldOut && (
              <span className="rounded-full bg-ink px-3 py-1 text-xs font-medium text-paper">
                Out of stock
              </span>
            )}
          </div>
          <span className="rounded-full bg-ink/45 px-2.5 py-0.5 font-display text-sm text-paper backdrop-blur-sm">
            {String(index + 1).padStart(2, "0")}
          </span>
        </div>
      </div>

      <div className="mt-5 flex items-start justify-between gap-4">
        <div>
          <h3 className="font-display text-[1.7rem] leading-[1.05]">{product.title}</h3>
          {product.localName && (
            <p className="mt-1 font-hand text-lg text-ink">{product.localName}</p>
          )}
        </div>
        <p className="shrink-0 text-right">
          <span className="block font-display text-2xl tabular-nums">
            {formatRange(option.price, option.priceMax)}
          </span>
          <span className="text-xs text-ink-soft">/ {option.label}</span>
        </p>
      </div>

      {product.benefit && (
        <p className="mt-2 flex items-center gap-1.5 text-sm text-leaf">
          <Leaf className="size-4" /> {product.benefit}
        </p>
      )}

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        {product.options.length > 1 ? (
        <div
          className="inline-flex rounded-full border border-line p-1"
          role="radiogroup"
          aria-label={`Pack size for ${product.name}`}
        >
          {product.options.map((o) => (
            <button
              key={o.id}
              type="button"
              role="radio"
              aria-checked={o.id === optionId}
              onClick={() => setOptionId(o.id)}
              disabled={soldOut}
              className={`min-h-10 rounded-full px-3.5 text-[0.82rem] transition ${o.id === optionId ? "bg-ink text-paper" : "text-ink-soft hover:text-ink"}`}
            >
              {o.label}
            </button>
          ))}
        </div>
        ) : (
          <span className="text-sm text-ink-soft">Final price on WhatsApp</span>
        )}
        {soldOut ? (
          <span className="text-sm text-ink-soft">Back soon</span>
        ) : qty > 0 ? (
          <QtyStepper
            qty={qty}
            label={`${product.name} ${option.label}`}
            onChange={(q) => setQty(product.id, option.id, q)}
          />
        ) : (
          <button
            type="button"
            onClick={add}
            className="group/add inline-flex h-11 items-center gap-2 rounded-full bg-ink pl-5 pr-1.5 text-sm text-paper transition hover:bg-mango"
          >
            Add
            <span className="grid size-8 place-items-center rounded-full bg-paper/15 transition-transform duration-300 group-hover/add:rotate-90">
              <Plus className="size-4" />
            </span>
          </button>
        )}
      </div>
    </article>
  );
}
