/**
 * Shop settings. Edit this file to change contact details, delivery rules
 * and time slots. No other code needs to change.
 */
export const site = {
  name: "Om Fruits",
  tagline: "Fresh fruit, picked at dawn and delivered to your door.",
  description:
    "Om Fruits is a fruit shop in Vile Parle East, Mumbai. Hand-sorted, seasonal fruit delivered to your door. Fill your basket and order on WhatsApp.",

  /** WhatsApp number in international format, digits only. */
  whatsapp: "916394279713",
  phoneDisplay: "+91 63942 79713",

  /** Google Form where customers can give feedback about the website. */
  feedbackUrl:
    "https://docs.google.com/forms/d/e/1FAIpQLSftX2pkO9dpViyiiBH2G38XFpGSdbw4Ac1krQESKUuRkyIFFA/viewform",

  /**
   * Live fruit list: the shop's Google Sheet, published as CSV. Edit prices,
   * stock and "fresh today" in the sheet and the site updates by itself.
   */
  catalogUrl:
    process.env.NEXT_PUBLIC_CATALOG_URL ??
    "https://docs.google.com/spreadsheets/d/e/2PACX-1vQMRflMEjt6uaSdI8um7MDrmI41HJAojls4ASWRlsElR9KZS8uHqqu0LEs8TuaC-wsjWybleM68FdFP/pub?gid=0&single=true&output=csv",
  /** Google Apps Script web app that records every order in the sheet. */
  orderSheetUrl:
    process.env.NEXT_PUBLIC_ORDER_SHEET_URL ??
    "https://script.google.com/macros/s/AKfycbyb7bvK_vTvryatIO_9FlpLpPUU-GLXBz5kYnhc3TxpUiVfud5R0FymaDbd0jaTQuKk/exec",
  developer: {
    name: "Ayush Gupta",
    linkedin: "https://www.linkedin.com/in/ayush-gupta0511/",
    github: "https://github.com/Ayushgupta0511",
  },

  /** Set NEXT_PUBLIC_SITE_URL in Vercel to your real domain. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",

  /** The physical shop. */
  area: "Vile Parle East",
  locality: "Vile Parle",
  city: "Mumbai",
  state: "Maharashtra",
  address: "Vile Parle East, Vile Parle, Mumbai",
  hours: "10 AM – 9 PM",
  owners: ["Om Prakash Gupta", "Jai Prakash Gupta"],
  /**
   * Paste your shop's Google Maps share link here once you have it
   * (Google Maps, open your shop, Share, Copy link). Until then the button
   * opens a map search for the area.
   */
  mapsUrl: "",

  /** Money rules, in rupees. */
  minOrder: 200,
  deliveryFee: 40,
  freeDeliveryAbove: 500,


  /** Delivery slots, inside shop hours. `startHour` is in 24h time. */
  slots: [
    { id: "morning", label: "Morning", time: "10 AM – 1 PM", startHour: 10 },
    { id: "afternoon", label: "Afternoon", time: "1 – 4 PM", startHour: 13 },
    { id: "evening", label: "Evening", time: "4 – 8 PM", startHour: 16 },
  ],
  /** A same-day slot closes this many hours before it starts. */
  slotCutoffHours: 2,
  /** How many days ahead a customer can book. */
  maxAdvanceDays: 7,

  /** Seconds a customer must wait between two orders (spam guard). */
  orderCooldownSeconds: 60,
} as const;

export type Slot = (typeof site.slots)[number];

export function whatsappLink(text?: string) {
  const base = `https://wa.me/${site.whatsapp}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}

/** Google Maps link for the "Find us" button. */
export function mapsLink() {
  if (site.mapsUrl) return site.mapsUrl;
  const q = `${site.area}, ${site.city}`;
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
}

