"use client";

import Link from "next/link";
import { useState } from "react";
import { whatsappLink } from "@/config/site";
import { addToCart, openCart } from "@/lib/cart";
import { orderHistory, paymentLabel, type Order } from "@/lib/orders";
import { getOption } from "@/lib/catalog";
import { formatRange } from "@/lib/products";
import { useHydrated } from "@/lib/store";
import { FruitArt } from "./fruit-art";
import { ArrowRight, Refresh, Trash, WhatsApp } from "./icons";

export function OrderHistory() {
  const orders = orderHistory.useValue();
  const hydrated = useHydrated();
  const [notice, setNotice] = useState<string | null>(null);
  const [confirmClear, setConfirmClear] = useState(false);

  const reorder = (order: Order) => {
    let added = 0;
    const skipped: string[] = [];
    for (const item of order.items) {
      const found = getOption(item.productId, item.optionId);
      if (found && found.product.inStock) {
        addToCart(item.productId, item.optionId, item.qty);
        added++;
      } else {
        skipped.push(item.name);
      }
    }
    setNotice(
      skipped.length
        ? `Added ${added} item${added === 1 ? "" : "s"}. Not available right now: ${skipped.join(", ")}.`
        : null,
    );
    if (added > 0) openCart();
  };

  if (!hydrated) {
    return <div className="h-64 animate-pulse rounded-[2rem] bg-ink/5" />;
  }

  if (orders.length === 0) {
    return (
      <div className="flex flex-col items-center rounded-[2rem] border border-dashed border-ink/25 py-20 text-center">
        <FruitArt kind="strawberry" className="w-24 rotate-12" />
        <h2 className="mt-6 font-display text-3xl">No orders yet</h2>
        <p className="mt-2 max-w-sm text-ink-soft">
          Orders you place from this phone or browser will show up here, so you can reorder in
          one tap.
        </p>
        <Link href="/shop" className="mt-8 inline-flex items-center gap-2 rounded-full bg-ink px-7 py-3.5 text-paper hover:bg-leaf">
          Place your first order <ArrowRight className="size-4" />
        </Link>
      </div>
    );
  }

  return (
    <div>
      {notice && (
        <p role="status" className="mb-6 rounded-2xl bg-butter/50 px-5 py-3 text-sm">
          {notice}
        </p>
      )}
      <ol className="space-y-6">
        {orders.map((o) => (
          <li key={o.id} className="grid gap-6 rounded-[2rem] border border-line bg-cream p-6 sm:p-8 md:grid-cols-12">
            <div className="md:col-span-4">
              <p className="text-xs uppercase tracking-[0.2em] text-ink-soft">
                {new Date(o.createdAt).toLocaleDateString("en-IN", {
                  day: "numeric",
                  month: "short",
                  year: "numeric",
                })}
              </p>
              <p className="mt-1 font-display text-2xl">{o.id}</p>
              <p className="mt-3 text-sm text-ink-soft">
                Delivery: {o.deliveryDateLabel}
                <br />
                {o.slot} · {paymentLabel[o.payment]}
              </p>
            </div>
            <ul className="space-y-1.5 text-[0.95rem] md:col-span-5">
              {o.items.map((i) => (
                <li key={`${i.productId}:${i.optionId}`} className="flex justify-between gap-3">
                  <span>
                    {i.name} <span className="text-ink-soft">({i.option}) × {i.qty}</span>
                  </span>
                  <span className="tabular-nums">{formatRange(i.lineTotal, i.lineMax ?? i.lineTotal)}</span>
                </li>
              ))}
              <li className="flex justify-between border-t border-line pt-2 font-display text-xl">
                {(o.totalMax ?? o.total) > o.total ? "Estimate" : "Total"} <span className="tabular-nums">{formatRange(o.total, o.totalMax ?? o.total)}</span>
              </li>
            </ul>
            <div className="flex flex-wrap content-start gap-2 md:col-span-3 md:flex-col">
              <button
                type="button"
                onClick={() => reorder(o)}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-ink px-5 text-sm text-paper transition hover:bg-mango"
              >
                <Refresh className="size-4" /> Reorder
              </button>
              <a
                href={whatsappLink(`Hi Om Fruits! Asking about my order ${o.id}.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-line px-5 text-sm transition hover:border-ink"
              >
                <WhatsApp className="size-4 text-[#1f8f4e]" /> Ask about it
              </a>
            </div>
          </li>
        ))}
      </ol>

      <div className="mt-10 flex items-center justify-end gap-3 text-sm">
        {confirmClear ? (
          <>
            <span className="text-ink-soft">Delete all order history from this device?</span>
            <button
              type="button"
              onClick={() => {
                orderHistory.set([]);
                setConfirmClear(false);
              }}
              className="rounded-full bg-berry px-4 py-2 text-paper"
            >
              Yes, delete
            </button>
            <button type="button" onClick={() => setConfirmClear(false)} className="rounded-full border border-line px-4 py-2">
              Cancel
            </button>
          </>
        ) : (
          <button
            type="button"
            onClick={() => setConfirmClear(true)}
            className="inline-flex items-center gap-1.5 px-2 py-3 text-ink-soft hover:text-berry"
          >
            <Trash className="size-4" /> Clear history
          </button>
        )}
      </div>
    </div>
  );
}
