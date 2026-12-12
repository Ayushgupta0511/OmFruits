"use client";
import { useSyncExternalStore } from "react";
import { site } from "@/config/site";
import { fallbackCsv } from "@/data/fallback-catalog";
import { parseCatalog } from "./catalog-parse";
import type { Product } from "./products";
import { createLocalStore } from "./store";

const fallback = parseCatalog(fallbackCsv);

/** Last good copy of the sheet, kept in this browser so repeat visits are instant. */
const saved = createLocalStore<{ at: number; products: Product[] } | null>(
  // v2: products gained `title` and name-based ids. Old saved copies are ignored.
  "omf:catalog:v2",
  null,
);

/** What the shop sells right now: the saved sheet copy, else the built-in one. */
export function getProducts(): Product[] {
  if (typeof window === "undefined") return fallback;
  const s = saved.read();
  return s && Array.isArray(s.products) && s.products.length ? s.products : fallback;
}

export function useProducts(): Product[] {
  // The server snapshot is the fallback, so the first render always matches.
  return useSyncExternalStore(saved.subscribe, getProducts, () => fallback);
}

export function getProduct(id: string) {
  return getProducts().find((p) => p.id === id);
}

export function getOption(productId: string, optionId: string) {
  const product = getProduct(productId);
  const option = product?.options.find((o) => o.id === optionId);
  return product && option ? { product, option } : undefined;
}

let inflight: Promise<void> | null = null;

/** Pulls the latest sheet. Failures are silent: the saved copy keeps working. */
export function refreshCatalog(): Promise<void> {
  if (!site.catalogUrl) return Promise.resolve();
  if (inflight) return inflight;
  const ctrl = new AbortController();
  const timer = window.setTimeout(() => ctrl.abort(), 8000);
  inflight = fetch(site.catalogUrl, { cache: "no-store", signal: ctrl.signal })
    .then((res) => (res.ok ? res.text() : Promise.reject(new Error(String(res.status)))))
    .then((text) => {
      const products = parseCatalog(text);
      // An empty or broken sheet must never wipe the shop.
      if (products.length === 0) return;
      const current = saved.read();
      if (current && JSON.stringify(current.products) === JSON.stringify(products)) return;
      saved.set({ at: Date.now(), products });
    })
    .catch(() => {})
    .finally(() => {
      window.clearTimeout(timer);
      inflight = null;
    });
  return inflight;
}
