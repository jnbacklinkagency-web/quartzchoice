"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Gem, Search } from "lucide-react";

interface Hit { slug: string; title: string; category: string }

export default function SearchBox({ initial = "" }: { initial?: string }) {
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
    <form className="search-wrap" role="search"
      onSubmit={(e) => { e.preventDefault(); router.push(`/search?q=${encodeURIComponent(q)}`); setHits([]); }}>
      <label htmlFor="site-search" style={{ position: "absolute", left: -9999 }}>Search products</label>
      <input id="site-search" type="search" value={q} autoComplete="off"
        placeholder="Search products, categories, brands…"
        onChange={(e) => setQ(e.target.value)}
        style={{ borderRadius: 999, padding: "16px 24px 16px 52px", fontSize: 16 }} />
      <Search size={20} color="var(--accent)"
        style={{ position: "absolute", left: 20, top: "50%", transform: "translateY(-50%)" }} />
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
