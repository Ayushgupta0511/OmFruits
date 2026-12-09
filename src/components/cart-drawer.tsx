"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { site } from "@/config/site";
import { closeCart, setQty, ui, useCart } from "@/lib/cart";
import { formatPrice, formatRange } from "@/lib/products";
import { DeliveryProgress } from "./delivery-progress";
import { FruitArt } from "./fruit-art";
import { ArrowRight, Close } from "./icons";
import { QtyStepper } from "./qty-stepper";

export function CartDrawer() {
  const { cartOpen } = ui.useValue();
  const { lines, count, subtotal, subtotalMax, delivery, total, totalMax, toMinimum } = useCart();
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!cartOpen) return;
    const html = document.documentElement;
    html.dataset.lock = "true";
    const returnTo = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && closeCart();
    window.addEventListener("keydown", onKey);
    return () => {
      delete html.dataset.lock;
      window.removeEventListener("keydown", onKey);
      returnTo?.focus?.();
    };
  }, [cartOpen]);

  return (
    <div
      className={`fixed inset-0 z-50 ${cartOpen ? "" : "pointer-events-none"}`}
      aria-hidden={!cartOpen}
      inert={!cartOpen}
    >
      <div
        className={`absolute inset-0 bg-ink/40 backdrop-blur-[2px] transition-opacity duration-500 ${cartOpen ? "opacity-100" : "opacity-0"}`}
        onClick={closeCart}
      />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Your basket"
        className={`absolute inset-y-0 right-0 flex w-full max-w-[440px] flex-col bg-paper transition-[translate,box-shadow] duration-500 ease-[var(--ease-soft)] ${cartOpen ? "translate-x-0 shadow-[-30px_0_60px_-20px_rgb(26_42_29/0.35)]" : "translate-x-full"}`}
      >
        <div className="flex items-center justify-between border-b border-line px-6 py-5">
          <div>
            <h2 className="font-display text-3xl">Your basket</h2>
            <p className="text-sm text-ink-soft">
              {count === 0 ? "Nothing here yet" : `${count} item${count > 1 ? "s" : ""}`}
            </p>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={closeCart}
            className="grid size-11 place-items-center rounded-full border border-line transition hover:rotate-90 hover:bg-ink hover:text-paper"
            aria-label="Close basket"
          >
            <Close />
          </button>
        </div>

        {lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
            <div className="relative mb-6 h-28 w-40">
              <FruitArt kind="orange" className="absolute left-2 top-4 w-20 -rotate-12" />
              <FruitArt kind="cherry" className="absolute right-2 top-0 w-16 rotate-6" />
            </div>
            <p className="font-display text-2xl">Your basket is empty</p>
            <p className="mt-2 max-w-xs text-ink-soft">
              The mangoes are getting lonely. Pick a few things you like.
            </p>
            <Link
              href="/shop"
              onClick={closeCart}
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-paper transition hover:bg-leaf"
            >
              Browse the market <ArrowRight className="size-4" />
            </Link>
          </div>
        ) : (
          <>
            <div className="border-b border-line px-6 py-4">
              <DeliveryProgress subtotal={subtotal} />
            </div>
            <ul className="flex-1 divide-y divide-line overflow-y-auto overscroll-contain px-6">
              {lines.map((line) => (
                <li key={line.key} className="flex gap-4 py-5">
                  <div
                    className="relative size-20 shrink-0 overflow-hidden rounded-2xl"
                    style={{ background: line.product.tint }}
                  >
                    {line.product.image ? (
                      <Image
                        src={line.product.image}
                        alt=""
                        fill
                        sizes="80px"
                        quality={60}
                        className="object-cover"
                      />
                    ) : (
                      <FruitArt kind={line.product.fruit} className="absolute inset-0 m-auto w-3/5" />
                    )}
                  </div>
                  <div className="flex min-w-0 flex-1 flex-col">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="truncate font-display text-lg leading-tight">
                          {line.product.name}
                        </p>
                        <p className="text-sm text-ink-soft">
                          {line.option.label} · {formatRange(line.option.price, line.option.priceMax)}
                        </p>
                      </div>
                      <p className="font-semibold tabular-nums">
                        {formatRange(line.lineTotal, line.lineMax)}
                      </p>
                    </div>
                    <div className="mt-auto pt-2">
                      <QtyStepper
                        size="sm"
                        qty={line.qty}
                        label={`${line.product.name} ${line.option.label}`}
                        onChange={(q) => setQty(line.productId, line.optionId, q)}
                      />
                    </div>
                  </div>
                </li>
              ))}
            </ul>
            <div className="border-t border-line bg-cream px-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-5">
              <dl className="space-y-1.5 text-[0.95rem]">
                <div className="flex justify-between">
                  <dt className="text-ink-soft">Subtotal</dt>
                  <dd className="tabular-nums">{formatRange(subtotal, subtotalMax)}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-ink-soft">Delivery</dt>
                  <dd className="tabular-nums">
                    {delivery === 0 ? "Free" : formatPrice(delivery)}
                  </dd>
                </div>
                <div className="flex justify-between pt-2 font-display text-2xl">
                  <dt>{totalMax > total ? "Estimate" : "Total"}</dt>
                  <dd className="tabular-nums">{formatRange(total, totalMax)}</dd>
                </div>
              </dl>
              {totalMax > total && (
                <p className="mt-2 text-xs text-ink-soft">
                  Prices are a range. We confirm the final total on WhatsApp.
                </p>
              )}
              {toMinimum > 0 ? (
                <p className="mt-4 rounded-2xl bg-butter/40 px-4 py-3 text-sm">
                  Minimum order is {formatPrice(site.minOrder)}. Add{" "}
                  {formatPrice(toMinimum)} more to check out.
                </p>
              ) : (
                <Link
                  href="/checkout"
                  onClick={closeCart}
                  className="group mt-4 flex items-center justify-between rounded-full bg-mango py-2 pl-6 pr-2 text-lg text-white transition hover:bg-mango-deep"
                >
                  Checkout
                  <span className="grid size-11 place-items-center rounded-full bg-white/20 transition group-hover:translate-x-1">
                    <ArrowRight />
                  </span>
                </Link>
              )}
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
