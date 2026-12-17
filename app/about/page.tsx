import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/ui";

export const metadata: Metadata = {
  title: "About us",
  description: "Why Quartz Choice exists and how we choose what to feature.",
  alternates: { canonical: "/about" },
};

export default function Page() {
  return (
    <div className="wrap">
      <Breadcrumbs items={[{ label: "About us" }]} />
      <section className="block prose">
        <span className="eyebrow">Quartz Choice</span>
        <h1 style={{ fontSize: "clamp(32px,4.5vw,48px)", margin: "10px 0 20px" }}>About us</h1>

        <p>
          Quartz Choice is an editorial shopping magazine for readers in the
          US, UK and Canada. We compare products across home, beauty, tech,
          kitchen and everyday living, and we only feature picks we would
          genuinely consider buying ourselves.
        </p>
        <h2>How we choose</h2>
        <ul>
          <li>We research specs, materials and everyday usefulness before featuring anything.</li>
          <li>Every pick lists honest pros and “good to know” trade-offs.</li>
          <li>We never invent prices, ratings or reviews, and we never use fake discounts or countdowns.</li>
          <li>Prices change on Amazon, so we always ask you to check the current price there.</li>
        </ul>
        <h2>How we earn</h2>
        <p>
          As an Amazon Associate I earn from qualifying purchases. When you
          buy through links on this site, we may earn a commission at no
          extra cost to you. That never changes which products we feature.
        </p>

      </section>
    </div>
  );
}
