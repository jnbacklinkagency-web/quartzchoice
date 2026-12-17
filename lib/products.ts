import { slugify } from "./site";

export interface Variant { name: string; images: string[]; affiliateUrl: string }
export interface Product {
  slug: string; title: string; category: string; subcategory: string; brand: string;
  shortDescription: string; longDescription: string; pros: string[]; cons: string[];
  specs: { key: string; value: string }[]; images: string[]; videoUrls: string[];
  variants: Variant[]; affiliateUrl: string; comparisonGroup: string; guideSlug: string;
  featured: boolean; updatedDate: string;
}

const SHEET_ID = process.env.SHEET_ID ?? "1yCQrBIsNrYyChaF0bvBQEVYDc1diZ5cIruChNrSZ58w";
const split = (v: string, sep = "|") => v.split(sep).map((s) => s.trim()).filter(Boolean);

/** Minimal RFC-4180 CSV parser (quoted fields, commas, newlines). */
function parseCsv(text: string): string[][] {
  const rows: string[][] = []; let row: string[] = [], field = "", quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') { field += '"'; i++; }
      else if (c === '"') quoted = false;
      else field += c;
    } else if (c === '"') quoted = true;
    else if (c === ",") { row.push(field); field = ""; }
    else if (c === "\n" || c === "\r") {
      if (c === "\r" && text[i + 1] === "\n") i++;
      row.push(field); field = "";
      if (row.some((f) => f.trim())) rows.push(row);
      row = [];
    } else field += c;
  }
  row.push(field);
  if (row.some((f) => f.trim())) rows.push(row);
  return rows;
}

/**
 * Reads products from the Google Sheet (first tab, header row required).
 * Rows sharing a slug are variants of one product. Returns [] while the
 * sheet is empty or unreachable, so pages show elegant empty states.
 */
export async function getProducts(): Promise<Product[]> {
  let text: string;
  try {
    const res = await fetch(
      `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:csv`,
      { next: { revalidate: 300 } },
    );
    if (!res.ok) return [];
    text = await res.text();
  } catch { return []; }

  const rows = parseCsv(text);
  if (rows.length < 2) return [];
  const head = rows[0].map((h) => h.trim().toLowerCase());
  if (!head.includes("slug") || !head.includes("title")) return [];
  const col = (r: string[], name: string) => (r[head.indexOf(name)] ?? "").trim();

  const bySlug = new Map<string, Product>();
  for (const r of rows.slice(1)) {
    const slug = slugify(col(r, "slug") || col(r, "title"));
    const title = col(r, "title");
    if (!slug || !title) continue;
    const variant: Variant = {
      name: col(r, "variant_name"),
      // A variant may have several images: pipe-separated in variant_image_url.
      images: split(col(r, "variant_image_url")),
      affiliateUrl: col(r, "affiliate_url"),
    };
    const existing = bySlug.get(slug);
    if (existing) {
      if (variant.name || variant.images.length) existing.variants.push(variant);
      for (const img of split(col(r, "image_urls")))
        if (!existing.images.includes(img)) existing.images.push(img);
      for (const vid of [...split(col(r, "video_urls")), ...split(col(r, "video_url"))])
        if (!existing.videoUrls.includes(vid)) existing.videoUrls.push(vid);
      continue;
    }
    bySlug.set(slug, {
      slug, title,
      category: col(r, "category") || "Uncategorized",
      subcategory: col(r, "subcategory"),
      brand: col(r, "brand"),
      shortDescription: col(r, "short_description"),
      longDescription: col(r, "long_description"),
      pros: split(col(r, "pros")), cons: split(col(r, "cons")),
      specs: split(col(r, "specs")).map((p) => {
        const i = p.indexOf(":");
        return i > 0 ? { key: p.slice(0, i).trim(), value: p.slice(i + 1).trim() }
                     : { key: p, value: "" };
      }),
      images: split(col(r, "image_urls")),
      // video_urls is pipe-separated (unlimited videos); legacy video_url still works.
      videoUrls: [...split(col(r, "video_urls")), ...split(col(r, "video_url"))],
      variants: variant.name || variant.images.length ? [variant] : [],
      affiliateUrl: col(r, "affiliate_url"),
      comparisonGroup: slugify(col(r, "comparison_group")),
      guideSlug: slugify(col(r, "guide_slug")),
      featured: /^(yes|true|1)$/i.test(col(r, "featured")),
      updatedDate: col(r, "updated_date"),
    });
  }
  return [...bySlug.values()];
}

export const getProduct = async (slug: string) =>
  (await getProducts()).find((p) => p.slug === slug);
export const categoriesOf = (ps: Product[]) =>
  [...new Set(ps.map((p) => p.category))].sort();
