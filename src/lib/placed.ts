"use client";

import type { Order } from "@/lib/orders";
import { createLocalStore } from "@/lib/store";

/**
 * After a customer taps "Send on WhatsApp" on a phone, the browser leaves for
 * the WhatsApp app. When they come back (page restored or reloaded) we show
 * the confirmation again, until they dismiss it or start a new basket.
 */
export const placedDismissedAt = createLocalStore<number>("omf:placed-dismissed-at", 0);

export function dismissPlaced() {
  placedDismissedAt.set(Date.now());
}

const WINDOW_MS = 30 * 60 * 1000;

export function pickRecentOrder(orders: Order[], dismissedAt: number, now: number) {
  const latest = orders[0];
  if (!latest) return null;
  if (latest.createdAt <= dismissedAt) return null;
  return now - latest.createdAt < WINDOW_MS ? latest : null;
}
