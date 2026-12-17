import Link from "next/link";
import { ChevronRight, Gem, Home } from "lucide-react";
import type { ReactNode } from "react";

export function Breadcrumbs({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <nav className="crumbs" aria-label="Breadcrumb">
      <Link href="/" aria-label="Home"><Home size={15} /></Link>
      {items.map((it) => (
        <span key={it.label} style={{ display: "inline-flex", gap: 8, alignItems: "center" }}>
          <ChevronRight size={14} />
          {it.href ? <Link href={it.href}>{it.label}</Link> : <span aria-current="page">{it.label}</span>}
        </span>
      ))}
    </nav>
  );
}

export function EmptyState({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="empty">
      <Gem size={40} />
      <h3>{title}</h3>
      <p style={{ maxWidth: 520, margin: "0 auto" }}>{children}</p>
    </div>
  );
}

export function SectionHead({ eyebrow, title, href, linkLabel }: {
  eyebrow: string; title: string; href?: string; linkLabel?: string;
}) {
  return (
    <div className="section-head">
      <div>
        <span className="eyebrow">{eyebrow}</span>
        <h2>{title}</h2>
      </div>
      {href && <Link href={href} className="btn ghost">{linkLabel ?? "View all"}</Link>}
    </div>
  );
}
