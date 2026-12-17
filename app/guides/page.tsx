import type { Metadata } from "next";
import Link from "next/link";
import { BookOpen } from "lucide-react";
import { getProducts } from "@/lib/products";
import { humanize } from "@/lib/site";
import { Breadcrumbs, EmptyState } from "@/components/ui";

export const metadata: Metadata = {
  title: "Buying Guides",
  description: "What to look for, what to skip, and the picks worth your money.",
  alternates: { canonical: "/guides" },
};
export const revalidate = 300;

export default async function GuidesPage() {
  const products = await getProducts();
  const guides = [...new Set(products.map((p) => p.guideSlug).filter(Boolean))];
  return (
    <div className="wrap">
      <Breadcrumbs items={[{ label: "Buying Guides" }]} />
      <section className="block">
        <span className="eyebrow">Choose well</span>
        <h1 style={{ fontSize: "clamp(32px,4.5vw,48px)", margin: "10px 0 30px" }}>Buying guides</h1>
        {guides.length === 0 ? (
          <EmptyState title="First guides coming soon">
            Each guide explains what actually matters, what to skip, and the
            picks we’d spend our own money on.
          </EmptyState>
        ) : (
          <div className="grid three">
            {guides.map((g) => {
              const items = products.filter((p) => p.guideSlug === g);
              return (
                <Link key={g} href={`/guides/${g}`} className="card">
                  <span className="ic"><BookOpen size={24} /></span>
                  <h3>{humanize(g)}</h3>
                  <span className="muted" style={{ fontSize: 14 }}>
                    {items.length} picks inside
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
