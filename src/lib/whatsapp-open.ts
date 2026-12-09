"use client";
import { site, whatsappLink } from "@/config/site";

/**
 * Best link to open a WhatsApp chat with the order already typed.
 *
 * wa.me works everywhere, but on Android it goes wa.me → api.whatsapp.com →
 * whatsapp://, and the last hop runs without a tap, so Chrome and in-app
 * browsers often block it and leave the customer on a "Continue to chat" page.
 *
 * - Android: an intent:// link opens the app straight from the tap (WhatsApp or
 *   WhatsApp Business). If neither is installed, Chrome goes to wa.me instead.
 * - iPhone and computers: wa.me. iOS opens the app from a tapped wa.me link.
 */
export function whatsappOpenLink(text: string) {
  const web = whatsappLink(text);
  if (typeof navigator === "undefined" || !/Android/i.test(navigator.userAgent)) return web;
  return (
    `intent://send/?phone=${site.whatsapp}&text=${encodeURIComponent(text)}` +
    `#Intent;scheme=whatsapp;S.browser_fallback_url=${encodeURIComponent(web)};end`
  );
}

/** True on phones and tablets, where a new tab is unreliable. */
export function isTouchDevice() {
  return typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches;
}
