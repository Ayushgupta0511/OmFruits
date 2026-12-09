import { site, type Slot } from "@/config/site";

/** Local date as YYYY-MM-DD (not UTC, so late-night orders get the right day). */
export function isoDate(d: Date) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export function addDays(d: Date, n: number) {
  const copy = new Date(d);
  copy.setDate(copy.getDate() + n);
  return copy;
}

export function parseIsoDate(s: string) {
  const [y, m, d] = s.split("-").map(Number);
  return new Date(y, m - 1, d);
}

export function dateLabel(iso: string, now: Date) {
  const pretty = parseIsoDate(iso).toLocaleDateString("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "short",
  });
  if (iso === isoDate(now)) return `Today (${pretty})`;
  if (iso === isoDate(addDays(now, 1))) return `Tomorrow (${pretty})`;
  return pretty;
}

/** A same-day slot closes `slotCutoffHours` before it starts. */
export function slotOpen(slot: Slot, iso: string, now: Date) {
  if (iso !== isoDate(now)) return true;
  const closesAt = new Date(now);
  closesAt.setHours(slot.startHour - site.slotCutoffHours, 0, 0, 0);
  return now < closesAt;
}

export function anySlotOpen(iso: string, now: Date) {
  return site.slots.some((s) => slotOpen(s, iso, now));
}

export function dateInRange(iso: string, now: Date) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(iso)) return false;
  return iso >= isoDate(now) && iso <= isoDate(addDays(now, site.maxAdvanceDays));
}
