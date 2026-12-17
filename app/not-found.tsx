import Link from "next/link";
import { Gem, Home, Search } from "lucide-react";

export default function NotFound() {
  return (
    <div className="wrap" style={{ textAlign: "center", padding: "110px 22px" }}>
      <Gem size={52} color="var(--accent)" />
      <span className="eyebrow" style={{ display: "block", marginTop: 18 }}>404</span>
      <h1 style={{ fontSize: "clamp(34px,5vw,54px)", margin: "14px 0" }}>
        This facet doesn’t exist.
      </h1>
      <p className="muted">The page you’re looking for may have moved or been retired.</p>
      <div style={{ display: "flex", gap: 14, justifyContent: "center", marginTop: 30, flexWrap: "wrap" }}>
        <Link href="/" className="btn"><Home size={17} /> Back home</Link>
        <Link href="/search" className="btn ghost"><Search size={17} /> Search products</Link>
      </div>
    </div>
  );
}
