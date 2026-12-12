import type { FruitKind } from "@/components/fruit-art";

export type Category = "seasonal" | "daily" | "exotic";
export type Badge = "seasonal" | "fresh" | null;
/** Prices are a range (the sheet quotes e.g. 600-800). `price` is the low end. */
export type ProductOption = { id: string; label: string; price: number; priceMax: number };
export type Product = {
  id: string;
  /** Full name from the sheet, used in the basket and the WhatsApp message. */
  name: string;
  /** Name without the "(…)" part, shown as the card heading. */
  title: string;
  localName: string;
  category: Category;
  badge: Badge;
  inStock: boolean;
  /** Path under /public, or null when there is no photo yet. */
  image: string | null;
  /** Drawing shown when there is no photo. */
  fruit: FruitKind;
  tint: string;
  benefit: string;
  options: ProductOption[];
};

export const categories: { id: Category | "all"; label: string }[] = [
  { id: "all", label: "Everything" },
  { id: "seasonal", label: "Seasonal" },
  { id: "daily", label: "Daily" },
  { id: "exotic", label: "Exotic" },
];

export const badgeLabel: Record<Exclude<Badge, null>, string> = {
  seasonal: "In season",
  fresh: "Today's fresh",
};

export function formatPrice(rupees: number) {
  return `₹${rupees.toLocaleString("en-IN")}`;
}

/** "₹600–800", or just "₹600" when both ends match. */
export function formatRange(min: number, max: number) {
  if (max <= min) return formatPrice(min);
  return `${formatPrice(min)}–${max.toLocaleString("en-IN")}`;
}
