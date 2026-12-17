import type { Metadata } from "next";
import Link from "next/link";
import { getProducts, categoriesOf } from "@/lib/products";
import { slugify } from "@/lib/site";
import { categoryIcon } from "@/components/icons";
import { Breadcrumbs, EmptyState } from "@/components/ui";

export const metadata: Metadata = {
  title: "Categories",
  description: "Browse every Quartz Choice category — home, beauty, tech, kitchen and more.",
  alternates: { canonical: "/categories" },
};
export const revalidate = 300;

export default async function CategoriesPage() {
  const products = await getProducts();
  const categories = categoriesOf(products);
  return (
    <div className="wrap">
      <Breadcrumbs items={[{ label: "Categories" }]} />
      <section className="block">
        <span className="eyebrow">Browse</span>
        <h1 style={{ fontSize: "clamp(32px,4.5vw,48px)", margin: "10px 0 30px" }}>All categories</h1>
        {categories.length === 0 ? (
          <EmptyState title="Categories are on their way">
            We’re curating the first collection now. New categories will
            appear here as soon as their picks are ready.
          </EmptyState>
        ) : (
          <div className="grid cats">
            {categories.map((c) => {
              const Icon = categoryIcon(c);
              const items = products.filter((p) => p.category === c);
              const subs = [...new Set(items.map((p) => p.subcategory).filter(Boolean))];
              return (
                <Link key={c} href={`/categories/${slugify(c)}`} className="card">
                  <span className="ic"><Icon size={24} /></span>
                  <h3>{c}</h3>
                  <span className="muted" style={{ fontSize: 14 }}>
                    {items.length} {items.length === 1 ? "pick" : "picks"}
                    {subs.length ? ` · ${subs.slice(0, 3).join(", ")}` : ""}
                  </span>
                </Link>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
