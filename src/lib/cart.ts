"use client";

import { useMemo } from "react";
import { site } from "@/config/site";
import { getOption, useProducts } from "@/lib/catalog";
import type { Product, ProductOption } from "@/lib/products";
import { dismissPlaced } from "@/lib/placed";
import { createLocalStore, createMemoryStore } from "@/lib/store";

/** Only ids and quantity are saved. Prices always come from the live sheet. */
export type CartItem = { productId: string; optionId: string; qty: number };

export type CartLine = CartItem & {
  key: string;
  product: Product;
  option: ProductOption;
  lineTotal: number;
  /** Top of the quoted price range for this line. */
  lineMax: number;
};

const MAX_QTY = 20;

const cartStore = createLocalStore<CartItem[]>("omf:cart", []);

export const ui = createMemoryStore({
  cartOpen: false,
  toast: null as null | { id: number; title: string; detail: string },
  bump: 0,
});

export function openCart() {
  ui.set((s) => ({ ...s, cartOpen: true }));
}
export function closeCart() {
  ui.set((s) => ({ ...s, cartOpen: false }));
}

let toastId = 0;
export function showToast(title: string, detail: string) {
  const id = ++toastId;
  ui.set((s) => ({ ...s, toast: { id, title, detail }, bump: s.bump + 1 }));
  window.setTimeout(() => {
    ui.set((s) => (s.toast?.id === id ? { ...s, toast: null } : s));
  }, 2600);
}

const same = (a: CartItem, productId: string, optionId: string) =>
  a.productId === productId && a.optionId === optionId;

export function addToCart(productId: string, optionId: string, qty = 1) {
  dismissPlaced(); // a new basket means the last confirmation is old news
  cartStore.set((items) => {
    const existing = items.find((i) => same(i, productId, optionId));
    if (existing) {
      return items.map((i) =>
        i === existing ? { ...i, qty: Math.min(MAX_QTY, i.qty + qty) } : i,
      );
    }
    return [...items, { productId, optionId, qty: Math.min(MAX_QTY, qty) }];
  });
}

export function setQty(productId: string, optionId: string, qty: number) {
  cartStore.set((items) =>
    qty <= 0
      ? items.filter((i) => !same(i, productId, optionId))
      : items.map((i) =>
          same(i, productId, optionId)
            ? { ...i, qty: Math.min(MAX_QTY, qty) }
            : i,
        ),
  );
}

export function clearCart() {
  cartStore.set([]);
}

export function getCartItems() {
  return cartStore.read();
}

export type CartTotals = {
  count: number;
  /** Low end of the quoted prices. Minimum order and free delivery use this. */
  subtotal: number;
  subtotalMax: number;
  delivery: number;
  total: number;
  totalMax: number;
  /** Rupees still needed for free delivery (0 when unlocked). */
  toFreeDelivery: number;
  /** Rupees still needed to reach the minimum order (0 when met). */
  toMinimum: number;
};

export function computeTotals(lines: CartLine[]): CartTotals {
  const subtotal = lines.reduce((sum, l) => sum + l.lineTotal, 0);
  const subtotalMax = lines.reduce((sum, l) => sum + l.lineMax, 0);
  const count = lines.reduce((sum, l) => sum + l.qty, 0);
  const free = subtotal >= site.freeDeliveryAbove;
  const delivery = subtotal === 0 || free ? 0 : site.deliveryFee;
  return {
    count,
    subtotal,
    subtotalMax,
    delivery,
    total: subtotal + delivery,
    totalMax: subtotalMax + delivery,
    toFreeDelivery: free ? 0 : site.freeDeliveryAbove - subtotal,
    toMinimum: Math.max(0, site.minOrder - subtotal),
  };
}

export function toLines(items: CartItem[]): CartLine[] {
  const lines: CartLine[] = [];
  for (const item of items) {
    const found = getOption(item.productId, item.optionId);
    // Skip anything removed from the menu or out of stock.
    if (!found || !found.product.inStock) continue;
    const qty = Math.max(1, Math.min(MAX_QTY, Math.floor(item.qty)));
    lines.push({
      ...item,
      qty,
      key: `${item.productId}:${item.optionId}`,
      product: found.product,
      option: found.option,
      lineTotal: found.option.price * qty,
      lineMax: found.option.priceMax * qty,
    });
  }
  return lines;
}

export function useCart() {
  const items = cartStore.useValue();
  const catalog = useProducts(); // re-price when the sheet changes
  return useMemo(() => {
    const lines = toLines(items);
    return { lines, ...computeTotals(lines) };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [items, catalog]);
}

export function useQtyInCart(productId: string, optionId: string) {
  const items = cartStore.useValue();
  return items.find((i) => same(i, productId, optionId))?.qty ?? 0;
}
