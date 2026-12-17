import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, ExternalLink, X } from "lucide-react";
import { getProducts } from "@/lib/products";
import { humanize, SITE } from "@/lib/site";
import { Breadcrumbs } from "@/components/ui";
import ProductArt from "@/components/ProductArt";

export const revalidate = 300;

export async function generateMetadata({ params }: { params: Promise<{ group: string }> }): Promise<Metadata> {
  const { group } = await params;
  return {
    title: `${humanize(group)} compared`,
    description: `${humanize(group)} side by side — specs, pros, cons and who each one suits.`,
    alternates: { canonical: `/comparisons/${group}` },
  };
}

export default async function ComparisonPage({ params }: { params: Promise<{ group: string }> }) {
  const { group } = await params;
  const items = (await getProducts()).filter((p) => p.comparisonGroup === group);
  if (items.length === 0) notFound();
  const specKeys = [...new Set(items.flatMap((p) => p.specs.map((s) => s.key)))];

  return (
    <div className="wrap">
      <Breadcrumbs items={[{ label: "Comparisons", href: "/comparisons" }, { label: humanize(group) }]} />
      <section className="block">
        <span className="eyebrow">Comparison</span>
        <h1 style={{ fontSize: "clamp(30px,4.2vw,46px)", margin: "10px 0 26px" }}>
          {humanize(group)}, side by side
        </h1>
        <div className="compare-scroll">
          <table className="compare">
            <thead>
              <tr>
                <th aria-label="Attribute" />
                {items.map((p) => (
                  <th key={p.slug}>
                    <span style={{ position: "relative", display: "block", width: 150, height: 110, marginBottom: 12, borderRadius: 12, overflow: "hidden" }}>
                      {p.images[0] ? (
                        <Image src={p.images[0]} alt={p.title} fill sizes="150px" style={{ objectFit: "cover" }} />
                      ) : (
                        <ProductArt art={p.art} title={p.title} />
                      )}
                    </span>
                    <Link href={`/product/${p.slug}`}>{p.title}</Link>
                    {p.brand && <div className="muted" style={{ fontSize: 13, fontFamily: "var(--font-sans)" }}>by {p.brand}</div>}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="muted">Best for</td>
                {items.map((p) => <td key={p.slug}>{p.shortDescription || "—"}</td>)}
              </tr>
              {specKeys.map((key) => (
                <tr key={key}>
                  <td className="muted">{key}</td>
                  {items.map((p) => (
                    <td key={p.slug}>{p.specs.find((s) => s.key === key)?.value || "—"}</td>
                  ))}
                </tr>
              ))}
              <tr>
                <td className="muted">What we like</td>
                {items.map((p) => (
                  <td key={p.slug}>
                    {p.pros.length ? p.pros.map((pro) => (
                      <div key={pro} style={{ display: "flex", gap: 7, marginBottom: 6 }}>
                        <Check size={16} color="var(--accent)" style={{ flex: "none", marginTop: 3 }} /> {pro}
                      </div>
                    )) : "—"}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="muted">Good to know</td>
                {items.map((p) => (
                  <td key={p.slug}>
                    {p.cons.length ? p.cons.map((con) => (
                      <div key={con} style={{ display: "flex", gap: 7, marginBottom: 6 }}>
                        <X size={16} color="#e07a5f" style={{ flex: "none", marginTop: 3 }} /> {con}
                      </div>
                    )) : "—"}
                  </td>
                ))}
              </tr>
              <tr>
                <td aria-hidden />
                {items.map((p) => (
                  <td key={p.slug}>
                    {p.affiliateUrl && (
                      <a href={p.affiliateUrl} target="_blank" rel="sponsored nofollow noopener" className="btn">
                        Check price on Amazon <ExternalLink size={16} />
                      </a>
                    )}
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
        <p className="muted" style={{ fontSize: 13, marginTop: 18 }}>{SITE.disclosure}</p>
      </section>
    </div>
  );
}
