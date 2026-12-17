import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProduct, getProducts } from "@/lib/products";
import { SITE, slugify } from "@/lib/site";
import ProductDetail from "@/components/ProductDetail";
import ProductCard from "@/components/ProductCard";
import { Breadcrumbs, SectionHead } from "@/components/ui";

export const revalidate = 300;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = await getProduct(slug);
  if (!p) return { title: "Product not found" };
  return {
    title: p.title,
    description: p.shortDescription || `${p.title} — our honest take, specs, pros and cons.`,
    alternates: { canonical: `/product/${p.slug}` },
    openGraph: {
      title: p.title, description: p.shortDescription, type: "website",
      images: p.images[0] ? [{ url: p.images[0] }] : undefined,
    },
  };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = await getProduct(slug);
  if (!product) notFound();
  const related = (await getProducts())
    .filter((p) => p.slug !== slug && p.category === product.category)
    .slice(0, 4);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.title,
    ...(product.brand ? { brand: { "@type": "Brand", name: product.brand } } : {}),
    ...(product.shortDescription ? { description: product.shortDescription } : {}),
    ...(product.images.length ? { image: product.images } : {}),
    url: `${SITE.url}/product/${product.slug}`,
  };

  return (
    <div className="wrap">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Breadcrumbs items={[
        { label: "Categories", href: "/categories" },
        { label: product.category, href: `/categories/${slugify(product.category)}` },
        { label: product.title },
      ]} />
      <ProductDetail product={product} />
      {related.length > 0 && (
        <section className="block">
          <SectionHead eyebrow="Keep exploring" title={`More in ${product.category}`} />
          <div className="grid products">
            {related.map((p) => <ProductCard key={p.slug} product={p} />)}
          </div>
        </section>
      )}
    </div>
  );
}
