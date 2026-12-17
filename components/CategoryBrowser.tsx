"use client";
import { useMemo, useState } from "react";
import { SlidersHorizontal } from "lucide-react";
import type { Product } from "@/lib/products";
import ProductCard from "./ProductCard";
import { EmptyState } from "./ui";

export default function CategoryBrowser({ products }: { products: Product[] }) {
  const subs = [...new Set(products.map((p) => p.subcategory).filter(Boolean))];
  const brands = [...new Set(products.map((p) => p.brand).filter(Boolean))];
  const [sub, setSub] = useState("");
  const [brand, setBrand] = useState("");
  const [sort, setSort] = useState("featured");

  const shown = useMemo(() => {
    let list = products.filter(
      (p) => (!sub || p.subcategory === sub) && (!brand || p.brand === brand),
    );
    if (sort === "az") list = [...list].sort((a, b) => a.title.localeCompare(b.title));
    if (sort === "newest") list = [...list].sort((a, b) => b.updatedDate.localeCompare(a.updatedDate));
    if (sort === "featured") list = [...list].sort((a, b) => Number(b.featured) - Number(a.featured));
    return list;
  }, [products, sub, brand, sort]);

  return (
    <>
      <div className="filters">
        <SlidersHorizontal size={18} color="var(--accent)" aria-hidden />
        <button className={`chip${!sub ? " on" : ""}`} onClick={() => setSub("")}>All</button>
        {subs.map((s) => (
          <button key={s} className={`chip${sub === s ? " on" : ""}`} onClick={() => setSub(s)}>{s}</button>
        ))}
        {brands.length > 1 && (
          <select aria-label="Filter by brand" value={brand} onChange={(e) => setBrand(e.target.value)}>
            <option value="">All brands</option>
            {brands.map((b) => <option key={b} value={b}>{b}</option>)}
          </select>
        )}
        <select aria-label="Sort products" value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value="featured">Featured first</option>
          <option value="newest">Newest</option>
          <option value="az">Name A–Z</option>
        </select>
      </div>
      {shown.length === 0 ? (
        <EmptyState title="Nothing matches those filters">
          Try clearing a filter — or check back soon, new picks are added regularly.
        </EmptyState>
      ) : (
        <div className="grid products">
          {shown.map((p) => <ProductCard key={p.slug} product={p} />)}
        </div>
      )}
    </>
  );
}
