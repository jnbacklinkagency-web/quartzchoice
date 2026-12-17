import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/ui";

export const metadata: Metadata = {
  title: "Privacy policy",
  description: "What data Quartz Choice collects, why, and your choices.",
  alternates: { canonical: "/privacy" },
};

export default function Page() {
  return (
    <div className="wrap">
      <Breadcrumbs items={[{ label: "Privacy policy" }]} />
      <section className="block prose">
        <span className="eyebrow">Quartz Choice</span>
        <h1 style={{ fontSize: "clamp(32px,4.5vw,48px)", margin: "10px 0 20px" }}>Privacy policy</h1>

        <p><em>Last updated: December 2026.</em></p>
        <h2>What we collect</h2>
        <ul>
          <li><strong>Newsletter:</strong> your email address, only when you subscribe.</li>
          <li><strong>Contact form:</strong> your name, email and message, only when you write to us.</li>
          <li><strong>Theme preference:</strong> stored locally in your browser (light/dark mode).</li>
        </ul>
        <h2>How we use it</h2>
        <p>
          Newsletter emails are used only to send The Quartz Letter. Contact
          messages are used only to reply to you. We do not sell personal
          data, and we do not use it for advertising profiles.
        </p>
        <h2>Third parties</h2>
        <p>
          Product links go to Amazon, which has its own privacy policy and
          may set cookies when you visit. Product images are loaded from the
          URLs provided in our product data.
        </p>
        <h2>Your choices</h2>
        <p>
          You can unsubscribe from the newsletter at any time using the link
          in every email, or ask us to delete your data via the contact page.
          Depending on where you live, you may also have the right to
          access, correct or delete your personal data.
        </p>
        <h2>Contact</h2>
        <p>Questions about privacy? Reach us through the contact page.</p>

      </section>
    </div>
  );
}
