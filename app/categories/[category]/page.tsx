import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProducts } from "@/lib/products";
import { humanize, slugify } from "@/lib/site";
import CategoryBrowser from "@/components/CategoryBrowser";
import { Breadcrumbs } from "@/components/ui";

export const revalidate = 300;

export async function generateMetadata({ params }: { params: Promise<{ category: string }> }): Promise<Metadata> {
  const { category } = await params;
  const name = humanize(category);
  return {
    title: name,
    description: `Our carefully chosen ${name.toLowerCase()} picks, compared honestly, with no invented prices or reviews.`,
    alternates: { canonical: `/categories/${category}` },
  };
}

export default async function CategoryPage({ params }: { params: Promise<{ category: string }> }) {
  const { category } = await params;
  const products = (await getProducts()).filter((p) => slugify(p.category) === category);
  if (products.length === 0) notFound();
  const name = products[0].category;
  return (
    <div className="wrap">
      <Breadcrumbs items={[{ label: "Categories", href: "/categories" }, { label: name }]} />
      <section className="block">
        <span className="eyebrow">Category</span>
        <h1 style={{ fontSize: "clamp(32px,4.5vw,48px)", margin: "10px 0 8px" }}>{name}</h1>
        <p className="muted" style={{ marginBottom: 30 }}>
          {products.length} carefully chosen {products.length === 1 ? "pick" : "picks"}.
        </p>
        <CategoryBrowser products={products} />
      </section>
    </div>
  );
}
