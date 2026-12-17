import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import { getProducts } from "@/lib/products";
import { humanize } from "@/lib/site";
import ProductCard from "@/components/ProductCard";
import { Breadcrumbs } from "@/components/ui";

export const revalidate = 300;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  return {
    title: humanize(slug),
    description: `${humanize(slug)} — what to look for and the picks worth considering.`,
    alternates: { canonical: `/guides/${slug}` },
  };
}

export default async function GuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const items = (await getProducts()).filter((p) => p.guideSlug === slug);
  if (items.length === 0) notFound();
  const updated = items.map((p) => p.updatedDate).filter(Boolean).sort().at(-1);

  return (
    <div className="wrap">
      <Breadcrumbs items={[{ label: "Buying Guides", href: "/guides" }, { label: humanize(slug) }]} />
      <section className="block">
        <span className="eyebrow">Buying guide</span>
        <h1 style={{ fontSize: "clamp(30px,4.2vw,46px)", margin: "10px 0 12px" }}>{humanize(slug)}</h1>
        <p className="muted" style={{ maxWidth: 680 }}>
          {items.length} picks, compared on the things that actually matter —
          build, everyday usefulness and honest trade-offs.
          {updated ? ` Last updated ${updated}.` : ""}
        </p>

        <div className="card" style={{ margin: "30px 0" }}>
          <h3>How to choose</h3>
          <ul style={{ listStyle: "none", padding: 0, margin: "12px 0 0", display: "grid", gap: 10 }}>
            {[
              "Start with how you’ll use it every day, not the longest spec list.",
              "Check the size, materials and care instructions before the extras.",
              "Read the “good to know” notes on each pick — that’s where surprises hide.",
              "Prices change on Amazon; always confirm the current price before buying.",
            ].map((tip) => (
              <li key={tip} style={{ display: "flex", gap: 10 }}>
                <Check size={18} color="var(--accent)" style={{ flex: "none", marginTop: 3 }} /> {tip}
              </li>
            ))}
          </ul>
        </div>

        <div className="grid products">
          {items.map((p) => <ProductCard key={p.slug} product={p} />)}
        </div>
      </section>
    </div>
  );
}
