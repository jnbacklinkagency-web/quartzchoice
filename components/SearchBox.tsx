"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { ChevronDown, Gem, Search } from "lucide-react";

interface Hit { slug: string; title: string; category: string }

export default function SearchBox({ initial = "", variant = "page" }: {
  initial?: string; variant?: "page" | "header";
}) {
  const [q, setQ] = useState(initial);
  const [hits, setHits] = useState<Hit[]>([]);
  const router = useRouter();

  useEffect(() => {
    if (q.trim().length < 2) { setHits([]); return; }
    const t = setTimeout(async () => {
      try {
        const res = await fetch(`/api/search?q=${encodeURIComponent(q)}`);
        setHits((await res.json()).results ?? []);
      } catch { setHits([]); }
    }, 220);
    return () => clearTimeout(t);
  }, [q]);

  return (
    <form className={`search-wrap${variant === "page" ? " search-page" : ""}`} role="search"
      onSubmit={(e) => { e.preventDefault(); router.push(`/search?q=${encodeURIComponent(q)}`); setHits([]); }}>
      <div className="search-bar">
        <span className="search-all" aria-hidden="true">All <ChevronDown size={13} /></span>
        <label htmlFor={`site-search-${variant}`} style={{ position: "absolute", left: -9999 }}>
          Search Quartz Choice
        </label>
        <input id={`site-search-${variant}`} type="search" value={q} autoComplete="off"
          placeholder="Search Quartz Choice"
          onChange={(e) => setQ(e.target.value)} />
        <button type="submit" className="search-go" aria-label="Search">
          <Search size={20} />
        </button>
      </div>
      {hits.length > 0 && (
        <div className="suggestions">
          {hits.map((h) => (
            <Link key={h.slug} href={`/product/${h.slug}`} onClick={() => setHits([])}>
              <Gem size={17} />
              <span>{h.title} <span className="muted">· {h.category}</span></span>
            </Link>
          ))}
        </div>
      )}
    </form>
  );
}
