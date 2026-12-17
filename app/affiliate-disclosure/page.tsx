import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/ui";

export const metadata: Metadata = {
  title: "Affiliate disclosure",
  description: "How Quartz Choice earns money and what that means for you.",
  alternates: { canonical: "/affiliate-disclosure" },
};

export default function Page() {
  return (
    <div className="wrap">
      <Breadcrumbs items={[{ label: "Affiliate disclosure" }]} />
      <section className="block prose">
        <span className="eyebrow">Quartz Choice</span>
        <h1 style={{ fontSize: "clamp(32px,4.5vw,48px)", margin: "10px 0 20px" }}>Affiliate disclosure</h1>

        <p>
          <strong>As an Amazon Associate I earn from qualifying purchases.</strong>
        </p>
        <p>
          Quartz Choice participates in the Amazon Associates Program, an
          affiliate advertising program designed to provide a means for sites
          to earn advertising fees by advertising and linking to Amazon.
        </p>
        <h2>What this means for you</h2>
        <ul>
          <li>When you click a “Check price on Amazon” button and buy, we may earn a commission.</li>
          <li>You never pay more because of our links — the price is the same.</li>
          <li>Commissions never decide which products we feature or how we describe them.</li>
          <li>Prices and availability on Amazon can change at any time; always confirm on Amazon before buying.</li>
        </ul>
        <p>
          Affiliate links on this site are marked with
          rel=&quot;sponsored nofollow&quot; so search engines know they are commercial.
        </p>

      </section>
    </div>
  );
}
