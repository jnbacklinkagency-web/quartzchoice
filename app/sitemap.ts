import type { MetadataRoute } from "next";
import { getProducts, categoriesOf } from "@/lib/products";
import { SITE, slugify } from "@/lib/site";

export const revalidate = 300;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const products = await getProducts();
  const staticPages = ["", "/categories", "/comparisons", "/guides", "/about", "/contact", "/privacy", "/affiliate-disclosure"];
  return [
    ...staticPages.map((path) => ({ url: `${SITE.url}${path}`, changeFrequency: "weekly" as const })),
    ...categoriesOf(products).map((c) => ({
      url: `${SITE.url}/categories/${slugify(c)}`, changeFrequency: "weekly" as const,
    })),
    ...products.map((p) => ({
      url: `${SITE.url}/product/${p.slug}`,
      lastModified: p.updatedDate ? new Date(p.updatedDate) : undefined,
      changeFrequency: "weekly" as const,
    })),
    ...[...new Set(products.map((p) => p.comparisonGroup).filter(Boolean))].map((g) => ({
      url: `${SITE.url}/comparisons/${g}`, changeFrequency: "weekly" as const,
    })),
    ...[...new Set(products.map((p) => p.guideSlug).filter(Boolean))].map((g) => ({
      url: `${SITE.url}/guides/${g}`, changeFrequency: "weekly" as const,
    })),
  ];
}
