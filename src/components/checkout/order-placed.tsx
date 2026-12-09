"use client";

import Link from "next/link";
import { useState, useSyncExternalStore } from "react";
import { site } from "@/config/site";
import {
  buildWhatsAppMessage,
  formatAddress,
  orderWhatsAppLink,
  type Order,
} from "@/lib/orders";
import { formatRange } from "@/lib/products";
import { isTouchDevice, whatsappOpenLink } from "@/lib/whatsapp-open";
import { FruitArt } from "../fruit-art";
import { ArrowRight, Check, Copy, Message, Phone, WhatsApp } from "../icons";

const noop = () => () => {};
/** On phones: same-tab link that opens the WhatsApp app. On computers: wa.me in a new tab. */
function useWhatsAppButton(order: Order) {
  const text = buildWhatsAppMessage(order);
  const touch = useSyncExternalStore(noop, isTouchDevice, () => false);
  const href = useSyncExternalStore(
    noop,
    () => (isTouchDevice() ? whatsappOpenLink(text) : orderWhatsAppLink(order)),
    () => orderWhatsAppLink(order),
  );
  return { href, target: touch ? undefined : "_blank" };
}

export function OrderPlaced({ order, onDone }: { order: Order; onDone: () => void }) {
  const [copied, setCopied] = useState(false);
  const wa = useWhatsAppButton(order);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(buildWhatsAppMessage(order));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="relative mx-auto max-w-3xl py-6 text-center">
      <FruitArt kind="orange" className="fruit absolute -left-4 top-0 w-16 sm:w-24" style={{ ["--r" as string]: "-14deg" }} />
      <FruitArt kind="cherry" className="fruit absolute -right-2 top-16 w-14 sm:w-20" style={{ ["--anim" as string]: "drift-b", ["--r" as string]: "10deg" }} />

      <span className="fade-in mx-auto grid size-20 place-items-center rounded-full bg-moss text-paper">
        <Check className="size-9" />
      </span>
      <p className="fade-in mt-8 font-hand text-3xl text-leaf" style={{ ["--d" as string]: ".1s" }}>
        almost done!
      </p>
      <h1 className="fade-in mt-2 font-display text-[clamp(2.6rem,7vw,4.8rem)] leading-[0.95]" style={{ ["--d" as string]: ".15s" }}>
        Just hit <span className="wonk italic text-[#1f8f4e]">send</span> on WhatsApp.
      </h1>
      <p className="fade-in mx-auto mt-6 max-w-lg text-lg text-ink-soft" style={{ ["--d" as string]: ".25s" }}>
        Your order <strong className="font-semibold text-ink">{order.id}</strong> is written and
        waiting in WhatsApp. Once you send it, we&rsquo;ll reply to confirm the total and timing.
      </p>

      <div className="fade-in mx-auto mt-10 max-w-md rounded-[2rem] border border-line bg-cream p-6 text-left" style={{ ["--d" as string]: ".35s" }}>
        <div className="flex items-baseline justify-between">
          <span className="text-xs uppercase tracking-[0.2em] text-ink-soft">Order</span>
          <span className="font-display text-lg">{order.id}</span>
        </div>
        <ul className="mt-4 space-y-1.5 border-y border-line py-4 text-sm">
          {order.items.map((i) => (
            <li key={`${i.productId}:${i.optionId}`} className="flex justify-between gap-3">
              <span>
                {i.name} <span className="text-ink-soft">({i.option}) × {i.qty}</span>
              </span>
              <span className="tabular-nums">{formatRange(i.lineTotal, i.lineMax ?? i.lineTotal)}</span>
            </li>
          ))}
        </ul>
        <p className="mt-4 flex justify-between font-display text-2xl">
          {(order.totalMax ?? order.total) > order.total ? "Estimate" : "Total"} <span className="tabular-nums">{formatRange(order.total, order.totalMax ?? order.total)}</span>
        </p>
        <p className="mt-2 text-sm text-ink-soft">
          {order.deliveryDateLabel}, {order.slot}
        </p>
      </div>

      {!formatAddress(order.customer) && !order.location && (
        <p className="fade-in mx-auto mt-6 max-w-md rounded-2xl bg-butter/50 px-5 py-4 text-left text-sm leading-relaxed" style={{ ["--d" as string]: ".4s" }}>
          <strong className="font-semibold">Don&rsquo;t forget your address.</strong> After you
          send the order, please send your address as a text, a voice message, or a location
          pin in the same WhatsApp chat.
        </p>
      )}

      <div className="fade-in mt-8" style={{ ["--d" as string]: ".45s" }}>
        <p className="text-sm text-ink-soft">WhatsApp didn&rsquo;t open?</p>
        <div className="mt-3 flex flex-wrap justify-center gap-3">
          <a
            href={wa.href}
            target={wa.target}
            rel="noopener noreferrer"
            className="inline-flex h-12 items-center gap-2 rounded-full bg-[#1f8f4e] px-6 text-white transition hover:bg-[#177540]"
          >
            <WhatsApp /> Open WhatsApp again
          </a>
          <button
            type="button"
            onClick={copy}
            className="inline-flex h-12 items-center gap-2 rounded-full border border-ink/25 px-6 transition hover:border-ink"
          >
            {copied ? <Check /> : <Copy />} {copied ? "Copied" : "Copy order text"}
          </button>
          <a
            href={`tel:+${site.whatsapp}`}
            className="inline-flex h-12 items-center gap-2 rounded-full border border-ink/25 px-6 transition hover:border-ink"
          >
            <Phone /> {site.phoneDisplay}
          </a>
        </div>
        <p className="mx-auto mt-4 max-w-sm text-xs text-ink-soft">
          On a computer? Copy the order and paste it into WhatsApp on your phone, or message{" "}
          {site.phoneDisplay}.
        </p>
      </div>

      <a
        href={site.feedbackUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="fade-in mx-auto mt-10 flex max-w-md items-center gap-4 rounded-2xl border border-line bg-cream p-4 text-left transition hover:border-ink"
        style={{ ["--d" as string]: ".55s" }}
      >
        <span className="grid size-12 shrink-0 place-items-center rounded-full bg-butter">
          <Message />
        </span>
        <span className="text-sm leading-snug">
          <strong className="block text-base font-semibold">How was the website?</strong>
          <span className="text-ink-soft">Tell us what to improve. It takes one minute.</span>
        </span>
      </a>

      <div className="mt-10 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm">
        <Link href="/orders" onClick={onDone} className="border-b border-ink pb-0.5 hover:text-mango-deep">
          View my orders
        </Link>
        <Link href="/shop" onClick={onDone} className="inline-flex items-center gap-1.5 border-b border-ink pb-0.5 hover:text-mango-deep">
          Keep shopping <ArrowRight className="size-4" />
        </Link>
      </div>
    </div>
  );
}
