/**
 * Turns the owner's Google Sheet (published as CSV) into products.
 * Pure functions only, so it runs in the browser and in plain Node tests.
 */
import type { Category, Product } from "./products";

/** Photos that exist in /public/images. Add a name here after adding a photo. */
const PHOTOS = ["mango", "banana", "apple", "pomegranate"];

type Extra = {
  match: RegExp;
  localName: string;
  benefit: string;
  tint: string;
  fruit: Product["fruit"];
  category: Category;
};

/** Looks and small extras for fruits we know. Anything else gets a neutral card. */
const EXTRAS: Extra[] = [
  { match: /mango|\baam\b/, localName: "Aam", benefit: "Rich in Vitamin A and C", tint: "#F4C45A", fruit: "mango", category: "seasonal" },
  { match: /banana|kela/, localName: "Kela", benefit: "Quick energy, high in potassium", tint: "#F2D36B", fruit: "banana", category: "daily" },
  { match: /apple|\bseb\b/, localName: "Seb", benefit: "High in fibre, good for digestion", tint: "#E9A496", fruit: "apple", category: "daily" },
  { match: /pomegranate|anar/, localName: "Anar", benefit: "Packed with antioxidants and iron", tint: "#E5AAA0", fruit: "pomegranate", category: "daily" },
  { match: /papaya|papita/, localName: "Papita", benefit: "Good for digestion", tint: "#F6C28B", fruit: "leaf", category: "daily" },
  { match: /grape|angoor/, localName: "Angoor", benefit: "Juicy and naturally sweet", tint: "#D3DF9B", fruit: "leaf", category: "daily" },
  { match: /chikoo|chiku|sapota/, localName: "Chikoo", benefit: "Naturally sweet, quick energy", tint: "#DDBF98", fruit: "leaf", category: "daily" },
  { match: /watermelon|tarbooj/, localName: "Tarbooj", benefit: "Hydrating on a hot day", tint: "#F2A3A3", fruit: "watermelon", category: "seasonal" },
];

/** Splits CSV text into rows. Handles quotes, commas inside quotes, CRLF and a BOM. */
export function parseCsv(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = "";
  let quoted = false;
  const src = text.replace(/^\uFEFF/, "");
  for (let i = 0; i < src.length; i++) {
    const ch = src[i];
    if (quoted) {
      if (ch === '"' && src[i + 1] === '"') {
        cell += '"';
        i++;
      } else if (ch === '"') quoted = false;
      else cell += ch;
    } else if (ch === '"') quoted = true;
    else if (ch === ",") {
      row.push(cell);
      cell = "";
    } else if (ch === "\n" || ch === "\r") {
      if (ch === "\r" && src[i + 1] === "\n") i++;
      row.push(cell);
      cell = "";
      if (row.some((c) => c.trim())) rows.push(row);
      row = [];
    } else cell += ch;
  }
  row.push(cell);
  if (row.some((c) => c.trim())) rows.push(row);
  return rows;
}

/** "600-800", "₹600 – 800", "1,200-1,400" or "60" -> [min, max]. */
export function parsePriceRange(raw: string): [number, number] | null {
  const nums = (raw.replace(/,/g, "").match(/\d+(?:\.\d+)?/g) ?? [])
    .map(Number)
    .filter((n) => Number.isFinite(n));
  if (nums.length === 0 || nums.length > 2) return null;
  const min = Math.min(...nums);
  const max = Math.max(...nums);
  if (min <= 0 || max > 100000) return null;
  return [Math.round(min), Math.round(max)];
}

const isNo = (v: string) => /^(no|n|false|0|out|sold ?out)$/i.test(v.trim());
const isYes = (v: string) => /^(yes|y|true|1|ok)$/i.test(v.trim());

const slug = (s: string) =>
  s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 40);

/** Catalog from CSV text. Rows without a name or a usable price are skipped. */
export function parseCatalog(csv: string): Product[] {
  const rows = parseCsv(csv);
  if (rows.length < 2) return [];
  const header = rows[0].map((h) => h.trim().toLowerCase().replace(/[^a-z0-9]+/g, "_"));
  const col = (name: string) => header.indexOf(name);
  const iId = col("fruit_id");
  const iName = col("fruit_name");
  const iUnit = col("unit");
  const iPrice = col("price_range_inr");
  const iStock = col("in_stock");
  const iFresh = col("fresh_today");
  const iImage = col("image_filename");
  if (iName < 0 || iPrice < 0) return [];

  const out: Product[] = [];
  const seen = new Set<string>();
  for (const r of rows.slice(1, 201)) {
    const name = (r[iName] ?? "").trim().slice(0, 60);
    const range = parsePriceRange(r[iPrice] ?? "");
    if (!name || !range) continue;
    const unit = ((iUnit >= 0 ? r[iUnit] : "") ?? "").trim().slice(0, 30) || "1 kg";
    const key = name.toLowerCase();
    const extra = EXTRAS.find((e) => e.match.test(key));
    const rawId = ((iId >= 0 ? r[iId] : "") ?? "").trim();
    let id = `f-${slug(rawId) || slug(name)}`;
    while (seen.has(id)) id += "x";
    seen.add(id);
    const fileBase = ((iImage >= 0 ? r[iImage] : "") ?? "")
      .trim()
      .toLowerCase()
      .replace(/\.[a-z0-9]+$/, "");
    const image = PHOTOS.includes(fileBase) ? `/images/${fileBase}.webp` : null;
    out.push({
      id,
      name,
      localName: extra?.localName ?? "",
      category: extra?.category ?? "daily",
      badge: iFresh >= 0 && isYes(r[iFresh] ?? "") ? "fresh" : null,
      inStock: iStock >= 0 ? !isNo(r[iStock] ?? "") : true,
      image,
      fruit: extra?.fruit ?? "leaf",
      tint: extra?.tint ?? "#EADFC6",
      benefit: extra?.benefit ?? "",
      options: [{ id: "std", label: unit, price: range[0], priceMax: range[1] }],
    });
  }
  return out;
}
