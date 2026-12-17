import { humanize, slugify } from "./site";
import { RESEARCHED, type ArtVariant } from "./products-data";

export interface Variant { name: string; images: string[]; affiliateUrl: string }
export interface Product {
  slug: string; title: string; category: string; subcategory: string; brand: string;
  shortDescription: string; longDescription: string; pros: string[]; cons: string[];
  specs: { key: string; value: string }[]; images: string[]; videoUrls: string[];
  variants: Variant[]; affiliateUrl: string; comparisonGroup: string; guideSlug: string;
  featured: boolean; updatedDate: string; art: ArtVariant;
}

const SHEET_ID = process.env.SHEET_ID ?? "1yCQrBIsNrYyChaF0bvBQEVYDc1diZ5cIruChNrSZ58w";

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
 * Parses the sheet's "Image Code" column: SiteStripe HTML snippet(s) or
 * plain image URL(s), pipe-separated for a gallery. Extracts <img src>
 * from HTML; only https image URLs are kept.
 */
const imagesFromSheet = (raw: string): string[] => {
  const urls: string[] = [];
  for (const part of raw.split("|")) {
    const html = part.match(/<img[^>]+src=["']([^"']+)["']/i)?.[1];
    const url = (html ?? part.trim()).replace(/&amp;/g, "&");
    if (/^https:\/\/[^\s"']+$/.test(url) && !urls.includes(url)) urls.push(url);
  }
  return urls;
};

const asinOf = (url: string) =>
  url.match(/\/(?:dp|gp\/product)\/([A-Z0-9]{10})/i)?.[1]?.toUpperCase() ??
  url.match(/\b([A-Z0-9]{10})\b/)?.[1]?.toUpperCase() ?? "";

/** Title guess for a not-yet-researched link, from its URL slug segment. */
const titleFromUrl = (url: string) => {
  const seg = url.split("/dp/")[0].split("/").filter(Boolean).at(-1) ?? "";
  return seg && !seg.includes(".") ? humanize(seg) : "Amazon Pick";
};

/**
 * Reads the Google Sheet (columns: SL | Amazon Link | My Affiliate Link |
 * Status) and merges each row with researched content from products-data.ts
 * (keyed by ASIN). Button link = "My Affiliate Link" when filled, otherwise
 * the Amazon Link — filling the affiliate column later swaps every button
 * automatically within the 5-minute revalidation, no redeploy needed.
 * Unknown ASINs show a minimal honest card; nothing is invented.
 * Optional "Image Code" column: paste SiteStripe HTML or image URL(s)
 * (pipe-separated) and the image(s) appear within the revalidation window.
 */
export async function getProducts(): Promise<Product[]> {
  let text = "";
  try {
    const res = await fetch(
      `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:csv`,
      { next: { revalidate: 300 } },
    );
    if (res.ok) text = await res.text();
  } catch { /* sheet unreachable: code-side products below still show */ }

  const rows = text ? parseCsv(text) : [];
  if (rows.length < 2) rows.push([]);
  const head = rows[0].map((h) => h.trim().toLowerCase());
  const col = (r: string[], name: string) =>
    head.includes(name) ? (r[head.indexOf(name)] ?? "").trim() : "";

  const products: Product[] = [];
  const seenAsins = new Set<string>();
  for (const r of rows.slice(1)) {
    const amazonLink = col(r, "amazon link");
    if (!amazonLink) continue;
    const asin = asinOf(amazonLink);
    if (asin) seenAsins.add(asin);
    if (/draft|hide|hidden|remove/i.test(col(r, "status"))) continue;
    const affiliateUrl = col(r, "my affiliate link") || amazonLink;
    // Optional SiteStripe image code / URL(s) pasted in the sheet.
    const sheetImages = imagesFromSheet(
      col(r, "image code") || col(r, "sitestripe image") || col(r, "image"),
    );
    const known = RESEARCHED[asin];
    if (known) {
      const { variantName, ...content } = known; // sheet affiliateUrl below overrides code-side
      const images = sheetImages.length ? sheetImages : known.images;
      products.push({
        ...content, images, videoUrls: [],
        variants: [{ name: variantName, images, affiliateUrl: "" }],
        affiliateUrl, updatedDate: "",
      });
    } else {
      const title = titleFromUrl(amazonLink);
      products.push({
        slug: slugify(`${title}-${asin || products.length}`), title,
        category: "New Picks", subcategory: "", brand: "",
        shortDescription: "Freshly added — full research and details coming soon.",
        longDescription: "", pros: [], cons: [], specs: [], images: sheetImages,
        videoUrls: [], variants: [], affiliateUrl,
        comparisonGroup: "", guideSlug: "", featured: false, updatedDate: "", art: "generic",
      });
    }
  }
  // Code-side researched products with an owner-supplied affiliate link
  // display even before they get a sheet row; a sheet row for the same
  // ASIN (handled above) wins for affiliate link and image.
  for (const [asin, known] of Object.entries(RESEARCHED)) {
    if (!known.affiliateUrl || seenAsins.has(asin)) continue;
    const { variantName, affiliateUrl, ...content } = known;
    products.push({
      ...content, videoUrls: [],
      variants: [{ name: variantName, images: known.images, affiliateUrl: "" }],
      affiliateUrl, updatedDate: "",
    });
  }
  return products;
}

export const getProduct = async (slug: string) =>
  (await getProducts()).find((p) => p.slug === slug);
export const categoriesOf = (ps: Product[]) =>
  [...new Set(ps.map((p) => p.category))].sort();
