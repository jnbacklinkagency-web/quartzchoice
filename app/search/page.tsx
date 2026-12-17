import type { Metadata } from "next";
import { getProducts } from "@/lib/products";
import ProductCard from "@/components/ProductCard";
import SearchBox from "@/components/SearchBox";
import { Breadcrumbs, EmptyState } from "@/components/ui";

export const metadata: Metadata = {
  title: "Search",
  description: "Search Quartz Choice picks, categories and brands.",
  alternates: { canonical: "/search" },
  robots: { index: false, follow: true },
};
export const revalidate = 300;

export default async function SearchPage({
  searchParams,
}: { searchParams: Promise<{ q?: string }> }) {
  const { q = "" } = await searchParams;
  const query = q.trim().toLowerCase();
  const products = await getProducts();
  const results = query
    ? products.filter((p) =>
        [p.title, p.category, p.subcategory, p.brand, p.shortDescription]
          .join(" ").toLowerCase().includes(query))
    : [];

  return (
    <div className="wrap">
      <Breadcrumbs items={[{ label: "Search" }]} />
      <section className="block" style={{ textAlign: "center" }}>
        <span className="eyebrow">Find your pick</span>
        <h1 style={{ fontSize: "clamp(32px,4.5vw,48px)", margin: "10px 0 28px" }}>Search</h1>
        <SearchBox initial={q} />
        <div style={{ marginTop: 44, textAlign: "left" }}>
          {query && results.length > 0 && (
            <>
              <p className="muted">{results.length} result{results.length > 1 ? "s" : ""} for “{q}”</p>
              <div className="grid products">
                {results.map((p) => <ProductCard key={p.slug} product={p} />)}
              </div>
            </>
          )}
          {query && results.length === 0 && (
            <EmptyState title={`No matches for “${q}”`}>
              {products.length === 0
                ? "Our first picks are being curated — search will light up as soon as they’re live."
                : "Try a category or brand name, or browse the full collection."}
            </EmptyState>
          )}
          {!query && (
            <EmptyState title="What are you looking for?">
              Start typing above — suggestions appear as you type.
            </EmptyState>
          )}
        </div>
      </section>
    </div>
  );
}
