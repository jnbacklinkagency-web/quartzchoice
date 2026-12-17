import { NextResponse } from "next/server";
import { getProducts } from "@/lib/products";

export async function GET(req: Request) {
  const q = (new URL(req.url).searchParams.get("q") ?? "").trim().toLowerCase();
  if (q.length < 2) return NextResponse.json({ results: [] });
  const results = (await getProducts())
    .filter((p) => [p.title, p.category, p.subcategory, p.brand]
      .join(" ").toLowerCase().includes(q))
    .slice(0, 6)
    .map((p) => ({ slug: p.slug, title: p.title, category: p.category }));
  return NextResponse.json({ results });
}
