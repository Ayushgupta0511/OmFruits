"use client";

import { site, whatsappLink } from "@/config/site";
import { formatPrice, formatRange } from "@/lib/products";
import type { CartLine, CartTotals } from "@/lib/cart";
import { createLocalStore } from "@/lib/store";

export type Customer = {
  name: string;
  phone: string;
  house: string;
  street: string;
  area: string;
  landmark: string;
  pincode: string;
};

export const emptyCustomer: Customer = {
  name: "",
  phone: "",
  house: "",
  street: "",
  area: "",
  landmark: "",
  pincode: "",
};

export type Payment = "upi" | "cod";

export type OrderItem = {
  productId: string;
  optionId: string;
  name: string;
  option: string;
  qty: number;
  price: number;
  /** Top of the price range. Missing on orders saved before ranges existed. */
  priceMax?: number;
  lineTotal: number;
  lineMax?: number;
};

export type Order = {
  id: string;
  createdAt: number;
  customer: Customer;
  location: string | null;
  deliveryDate: string; // YYYY-MM-DD
  deliveryDateLabel: string;
  slot: string;
  payment: Payment;
  note: string;
  items: OrderItem[];
  subtotal: number;
  subtotalMax?: number;
  delivery: number;
  total: number;
  totalMax?: number;
};

export const customerStore = createLocalStore<Customer>(
  "omf:customer",
  emptyCustomer,
);
export const orderHistory = createLocalStore<Order[]>("omf:orders", []);
const lastOrderStore = createLocalStore<number>("omf:last-order-at", 0);

/** e.g. OM-0912-K4TX: date + 4 random characters. */
export function makeOrderId(now = new Date()) {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; // no 0/O/1/I
  const bytes = new Uint8Array(4);
  crypto.getRandomValues(bytes);
  const code = Array.from(bytes, (b) => alphabet[b % alphabet.length]).join("");
  const mm = String(now.getMonth() + 1).padStart(2, "0");
  const dd = String(now.getDate()).padStart(2, "0");
  return `OM-${dd}${mm}-${code}`;
}

export const paymentLabel: Record<Payment, string> = {
  upi: "UPI on delivery",
  cod: "Cash on delivery",
};

export function toOrderItems(lines: CartLine[]): OrderItem[] {
  return lines.map((l) => ({
    productId: l.productId,
    optionId: l.optionId,
    name: l.product.name,
    option: l.option.label,
    qty: l.qty,
    price: l.option.price,
    priceMax: l.option.priceMax,
    lineTotal: l.lineTotal,
    lineMax: l.lineMax,
  }));
}

export function buildOrder(input: {
  customer: Customer;
  location: string | null;
  deliveryDate: string;
  deliveryDateLabel: string;
  slot: string;
  payment: Payment;
  note: string;
  lines: CartLine[];
  totals: CartTotals;
}): Order {
  const now = new Date();
  return {
    id: makeOrderId(now),
    createdAt: now.getTime(),
    customer: input.customer,
    location: input.location,
    deliveryDate: input.deliveryDate,
    deliveryDateLabel: input.deliveryDateLabel,
    slot: input.slot,
    payment: input.payment,
    note: input.note.trim(),
    items: toOrderItems(input.lines),
    subtotal: input.totals.subtotal,
    subtotalMax: input.totals.subtotalMax,
    delivery: input.totals.delivery,
    total: input.totals.total,
    totalMax: input.totals.totalMax,
  };
}

export function formatAddress(c: Customer) {
  return [c.house, c.street, c.area, c.landmark && `Near ${c.landmark}`, c.pincode]
    .map((s) => s && s.trim())
    .filter(Boolean)
    .join(", ");
}

export function buildWhatsAppMessage(order: Order) {
  const lines = [
    `🍃 *New order – ${site.name}*`,
    `Order ID: *${order.id}*`,
    "",
    `*Name:* ${order.customer.name}`,
    `*Phone:* ${order.customer.phone}`,
    `*Address:* ${formatAddress(order.customer) || "Will share on WhatsApp (voice message or location)"}`,
  ];
  if (order.location) lines.push(`*Location:* ${order.location}`);
  lines.push(
    `*Delivery:* ${order.deliveryDateLabel}, ${order.slot}`,
    `*Payment:* ${paymentLabel[order.payment]}`,
    "",
    "*Items*",
    ...order.items.map(
      (i) =>
        `• ${i.name} (${i.option}) × ${i.qty} = ${formatRange(i.lineTotal, i.lineMax ?? i.lineTotal)}`,
    ),
    "",
    `Subtotal: ${formatRange(order.subtotal, order.subtotalMax ?? order.subtotal)}`,
    `Delivery: ${order.delivery === 0 ? "Free" : formatPrice(order.delivery)}`,
    `*Estimated total: ${formatRange(order.total, order.totalMax ?? order.total)}*`,
    "(Final price confirmed on WhatsApp)",
  );
  if (order.note) lines.push("", `*Note:* ${order.note}`);
  return lines.join("\n");
}

export function orderWhatsAppLink(order: Order) {
  return whatsappLink(buildWhatsAppMessage(order));
}

/** Seconds left before this browser may place another order. */
export function cooldownLeft() {
  const last = lastOrderStore.read();
  const wait = site.orderCooldownSeconds * 1000 - (Date.now() - last);
  return wait > 0 ? Math.ceil(wait / 1000) : 0;
}

export function rememberOrder(order: Order) {
  orderHistory.set((all) => [order, ...all].slice(0, 50));
  lastOrderStore.set(order.createdAt);
  customerStore.set(order.customer);
}

/**
 * Sends the order to the Google Sheet (if configured). Fire-and-forget:
 * WhatsApp is the main channel, so a sheet failure never blocks the order.
 */
export function sendToSheet(order: Order, honeypot: string) {
  const url = site.orderSheetUrl;
  if (!url) return;
  const payload = {
    website: honeypot, // must stay empty; the script drops orders that fill it
    id: order.id,
    createdAt: new Date(order.createdAt).toISOString(),
    name: order.customer.name,
    phone: order.customer.phone,
    address: formatAddress(order.customer) || "To be shared on WhatsApp",
    pincode: order.customer.pincode,
    location: order.location ?? "",
    deliveryDate: order.deliveryDate,
    slot: order.slot,
    payment: paymentLabel[order.payment],
    items: order.items
      .map(
        (i) =>
          `${i.name} (${i.option}) x${i.qty} = ${i.lineTotal}${i.lineMax && i.lineMax > i.lineTotal ? `-${i.lineMax}` : ""}`,
      )
      .join("; "),
    subtotal: order.subtotal,
    delivery: order.delivery,
    total: order.total,
    totalMax: order.totalMax ?? order.total,
    note: order.note,
  };
  // text/plain avoids a CORS preflight, which Apps Script can't answer.
  fetch(url, {
    method: "POST",
    mode: "no-cors",
    keepalive: true,
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify(payload),
  }).catch(() => {});
}
