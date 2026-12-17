import type { Metadata } from "next";
import Link from "next/link";
import { Scale } from "lucide-react";
import { getProducts } from "@/lib/products";
import { humanize } from "@/lib/site";
import { Breadcrumbs, EmptyState } from "@/components/ui";

export const metadata: Metadata = {
  title: "Comparisons",
  description: "Side-by-side product comparisons with honest specs, pros and cons.",
  alternates: { canonical: "/comparisons" },
};
export const revalidate = 300;

export default async function ComparisonsPage() {
  const products = await getProducts();
  const groups = [...new Set(products.map((p) => p.comparisonGroup).filter(Boolean))];
  return (
    <div className="wrap">
      <Breadcrumbs items={[{ label: "Comparisons" }]} />
      <section className="block">
        <span className="eyebrow">Head to head</span>
        <h1 style={{ fontSize: "clamp(32px,4.5vw,48px)", margin: "10px 0 30px" }}>Comparisons</h1>
        {groups.length === 0 ? (
          <EmptyState title="First comparisons coming soon">
            We compare products spec by spec, with the trade-offs in plain
            English. The first head-to-heads are being prepared.
          </EmptyState>
        ) : (
          <div className="grid three">
            {groups.map((g) => {
              const items = products.filter((p) => p.comparisonGroup === g);
              return (
                <Link key={g} href={`/comparisons/${g}`} className="card">
                  <span className="ic"><Scale size={24} /></span>
                  <h3>{humanize(g)}</h3>
                  <span className="muted" style={{ fontSize: 14 }}>
                    {items.length} products compared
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
