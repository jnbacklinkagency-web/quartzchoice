import type { Metadata } from "next";
import { Mail } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import { Breadcrumbs } from "@/components/ui";

export const metadata: Metadata = {
  title: "Contact",
  description: "Questions, corrections or product suggestions — write to Quartz Choice.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div className="wrap">
      <Breadcrumbs items={[{ label: "Contact" }]} />
      <section className="block">
        <span className="eyebrow">Say hello</span>
        <h1 style={{ fontSize: "clamp(32px,4.5vw,48px)", margin: "10px 0 14px" }}>Contact us</h1>
        <p className="muted" style={{ maxWidth: 560, marginBottom: 34 }}>
          <Mail size={17} color="var(--accent)" style={{ verticalAlign: -3 }} />{" "}
          Questions, corrections, or a product you think we should compare?
          Send a message and we’ll reply by email.
        </p>
        <ContactForm />
      </section>
    </div>
  );
}
