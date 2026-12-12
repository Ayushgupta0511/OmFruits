/**
 * Turns the owner's Google Sheet (published as CSV) into products.
 * Pure functions only, so it runs in the browser and in plain Node tests.
 */
import type { Category, Product } from "./products";

/**
 * Photos that ship with the site, in /public/images/fruits as <name>.webp.
 * A new photo needs no code change: upload it to that folder and type its
 * exact file name (for example guava.jpg) in the sheet's Image_Filename.
 */
const PHOTOS = [
  "apples", "blueberries", "cherries", "chiku", "custard-apple", "green-grapes",
  "kiwi", "mango", "mini-orange", "muskmelon", "nectarine", "papaya", "pears",
  "persimmon", "pomegranate", "red-grapes", "strawberries",
];

type Extra = {
  match: RegExp;
  /** Shown in handwriting under the name when the sheet name has no "(…)". */
  localName: string;
  benefit: string;
  tint: string;
  fruit: Product["fruit"];
  category: Category;
  /** Photo to use when Image_Filename is empty or unknown. */
  photo?: string;
};

/**
 * Looks and small extras for fruits we know. First match wins, so the more
 * specific names (custard apple, green grapes) come before the general ones.
 * Anything not listed still works and gets a neutral card.
 */
const EXTRAS: Extra[] = [
  { match: /custard|sitaphal|sharifa/, localName: "Sitaphal", benefit: "Creamy, sweet and filling", tint: "#D6E3B4", fruit: "custard-apple", category: "seasonal", photo: "custard-apple" },
  { match: /persimmon|amarphal|japani phal/, localName: "Amarphal", benefit: "Honey-sweet, rich in Vitamin A", tint: "#F6C08F", fruit: "persimmon", category: "exotic", photo: "persimmon" },
  { match: /nectarine/, localName: "", benefit: "Juicy, smooth-skinned and sweet", tint: "#F5B9A0", fruit: "nectarine", category: "exotic", photo: "nectarine" },
  { match: /chiku|chikoo|sapota|sapodilla/, localName: "Sapota", benefit: "Naturally sweet, quick energy", tint: "#E3C9A8", fruit: "chiku", category: "daily", photo: "chiku" },
  { match: /muskmelon|kharbu|cantaloupe/, localName: "Kharbuja", benefit: "Cool and hydrating", tint: "#F7CFA0", fruit: "muskmelon", category: "daily", photo: "muskmelon" },
  { match: /watermelon|tarbooj|tarbuj/, localName: "Tarbooj", benefit: "Hydrating on a hot day", tint: "#F2A3A3", fruit: "watermelon", category: "seasonal" },
  { match: /strawberr/, localName: "", benefit: "High in Vitamin C", tint: "#F4B6B8", fruit: "strawberry", category: "seasonal", photo: "strawberries" },
  { match: /blueberr/, localName: "", benefit: "Rich in antioxidants", tint: "#C9D0EA", fruit: "blueberry", category: "exotic", photo: "blueberries" },
  { match: /cherr/, localName: "", benefit: "Deep red, sweet and juicy", tint: "#EDB0B8", fruit: "cherry", category: "exotic", photo: "cherries" },
  { match: /kiwi/, localName: "", benefit: "Loaded with Vitamin C", tint: "#CFE0A4", fruit: "kiwi", category: "exotic", photo: "kiwi" },
  { match: /orange|santra|mandarin|kinnow|narangi/, localName: "Santra", benefit: "Easy to peel, full of Vitamin C", tint: "#F9D08C", fruit: "orange", category: "daily", photo: "mini-orange" },
  { match: /\bpears?\b|nashpati|naspati/, localName: "Nashpati", benefit: "Juicy and high in fibre", tint: "#DCE6A8", fruit: "pear", category: "daily", photo: "pears" },
  { match: /(green|shine|muscat).*grape|grape.*(green|shine|muscat)/, localName: "Angoor", benefit: "Crisp, large and very sweet", tint: "#D9E8AE", fruit: "green-grapes", category: "exotic", photo: "green-grapes" },
  { match: /grape|angoor/, localName: "Angoor", benefit: "Seedless and sweet, easy to snack on", tint: "#E3BFD0", fruit: "grapes", category: "daily", photo: "red-grapes" },
  { match: /pomegranate|anar/, localName: "Anar", benefit: "Rich in antioxidants and fibre", tint: "#E5AAA0", fruit: "pomegranate", category: "daily", photo: "pomegranate" },
  { match: /mango|\baam\b|hapus|alphonso/, localName: "Aam", benefit: "Rich in Vitamin A and C", tint: "#F4C45A", fruit: "mango", category: "seasonal", photo: "mango" },
  { match: /papaya|papita/, localName: "Papita", benefit: "Good for digestion", tint: "#F8C49A", fruit: "papaya", category: "daily", photo: "papaya" },
  { match: /apple|\bseb\b/, localName: "Seb", benefit: "High in fibre, good for digestion", tint: "#E9A496", fruit: "apple", category: "daily", photo: "apples" },
  { match: /banana|kela/, localName: "Kela", benefit: "Quick energy, high in potassium", tint: "#F2D36B", fruit: "banana", category: "daily" },
];

const PHOTO_FILE = /^[A-Za-z0-9][A-Za-z0-9._-]{0,60}\.(jpe?g|png|webp|avif)$/i;

/**
 * Image path for the sheet's Image_Filename. Built-in photos are found by name
 * whatever extension the sheet says (old sheets say .jpg). Any other valid
 * file name is used as typed, so an uploaded photo works with no code change.
 * The name must match the uploaded file exactly (the server is case-sensitive).
 */
export function photoPath(raw: string, fallback?: string): string | null {
  const file = raw.trim().replace(/^.*[\\/]/, "");
  const base = file.replace(/\.[A-Za-z0-9]+$/, "").toLowerCase();
  if (base && PHOTOS.includes(base)) return `/images/fruits/${base}.webp`;
  if (PHOTO_FILE.test(file)) return `/images/fruits/${file}`;
  return fallback ? `/images/fruits/${fallback}.webp` : null;
}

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
    // "Custard Apple (Sitaphal)" -> title "Custard Apple", local name "Sitaphal".
    const paren = name.match(/^(.+?)\s*\(([^)]+)\)\s*$/);
    const title = paren ? paren[1] : name;
    const extra = EXTRAS.find((e) => e.match.test(name.toLowerCase()));
    // Ids come from the name, so reordering rows never mixes up baskets.
    let id = `f-${slug(name)}`;
    while (seen.has(id)) id += "x";
    seen.add(id);
    const image = photoPath((iImage >= 0 ? r[iImage] : "") ?? "", extra?.photo);
    out.push({
      id,
      name,
      title,
      localName: paren ? paren[2].trim() : (extra?.localName ?? ""),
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
