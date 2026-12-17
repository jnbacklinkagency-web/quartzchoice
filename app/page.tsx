import Link from "next/link";
import { ArrowRight, BookOpen, Scale, ShieldCheck } from "lucide-react";
import { getProducts, categoriesOf } from "@/lib/products";
import { humanize, slugify } from "@/lib/site";
import { categoryIcon } from "@/components/icons";
import ProductCard from "@/components/ProductCard";
import NewsletterForm from "@/components/NewsletterForm";
import Reveal from "@/components/Reveal";
import { EmptyState, SectionHead } from "@/components/ui";

export const revalidate = 300;

export default async function HomePage() {
  const products = await getProducts();
  const categories = categoriesOf(products);
  const featured = products.filter((p) => p.featured);
  const shown = (featured.length ? featured : products).slice(0, 8);
  const comparisons = [...new Set(products.map((p) => p.comparisonGroup).filter(Boolean))];
  const guides = [...new Set(products.map((p) => p.guideSlug).filter(Boolean))];

  return (
    <>
      <div className="wrap"><section className="hero-banner">
        <span className="eyebrow">Curated for US · UK · Canada</span>
        <h1>Beautiful things,<br /><em>chosen with care.</em></h1>
        <p>
          Honest comparisons and buying guides across home, beauty, tech and
          everyday living — every pick researched, nothing invented.
        </p>
        <div className="cta">
          <Link href="/categories" className="btn">Browse categories <ArrowRight size={17} /></Link>
          <Link href="/guides" className="btn ghost"><BookOpen size={17} /> Latest guides</Link>
        </div>
      </section></div>

      <section className="block wrap overlap">
        <SectionHead eyebrow="Shop by category" title="Every category, one standard" href="/categories" />
        {categories.length === 0 ? (
          <EmptyState title="The collection is being curated">
            Our first categories are on their way. Subscribe below and we’ll
            let you know the moment the edit goes live.
          </EmptyState>
        ) : (
          <div className="grid cats">
            {categories.map((c) => {
              const Icon = categoryIcon(c);
              const count = products.filter((p) => p.category === c).length;
              return (
                <Link key={c} href={`/categories/${slugify(c)}`} className="card">
                  <span className="ic"><Icon size={24} /></span>
                  <h3>{c}</h3>
                  <span className="muted" style={{ fontSize: 14 }}>
                    {count} {count === 1 ? "pick" : "picks"}
                  </span>
                  <span className="shop teal">Shop now</span>
                </Link>
              );
            })}
          </div>
        )}
      </section>

      <Reveal>
        <section className="block wrap"><div className="panel">
          <SectionHead eyebrow="Featured" title="This season’s edit" href="/categories" linkLabel="All products" />
          {shown.length === 0 ? (
            <EmptyState title="Featured picks coming soon">
              We only feature products we’ve genuinely compared. The first
              edit is being prepared now.
            </EmptyState>
          ) : (
            <div className="grid products">
              {shown.map((p) => <ProductCard key={p.slug} product={p} />)}
            </div>
          )}
        </div></section>
      </Reveal>

      <Reveal>
        <section className="block wrap">
          <div className="grid three">
            <div className="card">
              <span className="ic"><Scale size={24} /></span>
              <h3>Side-by-side comparisons</h3>
              <p className="muted">
                {comparisons.length
                  ? `${comparisons.length} comparison${comparisons.length > 1 ? "s" : ""} live now, specs and trade-offs in plain English.`
                  : "Head-to-head tables with specs and trade-offs in plain English."}
              </p>
              <Link href="/comparisons" className="btn ghost">Compare <ArrowRight size={16} /></Link>
            </div>
            <div className="card">
              <span className="ic"><BookOpen size={24} /></span>
              <h3>Buying guides</h3>
              <p className="muted">
                {guides.length
                  ? `${guides.length} guide${guides.length > 1 ? "s" : ""} to help you choose once, and choose well.`
                  : "What to look for, what to skip, and who each pick suits."}
              </p>
              <Link href="/guides" className="btn ghost">Read guides <ArrowRight size={16} /></Link>
            </div>
            <div className="card">
              <span className="ic"><ShieldCheck size={24} /></span>
              <h3>Why trust us</h3>
              <p className="muted">
                No invented prices, ratings or reviews. No fake discounts.
                If we wouldn’t buy it, we don’t feature it.
              </p>
              <Link href="/about" className="btn ghost">Our promise <ArrowRight size={16} /></Link>
            </div>
          </div>
          {(comparisons.length > 0 || guides.length > 0) && (
            <p className="muted" style={{ marginTop: 22, fontSize: 14 }}>
              {comparisons.slice(0, 3).map((g) => (
                <span key={g}><Link href={`/comparisons/${g}`} style={{ color: "var(--accent2)" }}>{humanize(g)}</Link>{"  ·  "}</span>
              ))}
              {guides.slice(0, 3).map((g) => (
                <span key={g}><Link href={`/guides/${g}`} style={{ color: "var(--accent2)" }}>{humanize(g)}</Link>{"  ·  "}</span>
              ))}
            </p>
          )}
        </section>
      </Reveal>

      <section className="block wrap">
        <NewsletterForm />
      </section>
    </>
  );
}
