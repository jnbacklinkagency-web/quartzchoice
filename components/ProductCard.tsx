import Image from "next/image";
import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { categoryIcon } from "./icons";
import type { Product } from "@/lib/products";

export default function ProductCard({ product }: { product: Product }) {
  const PlaceholderIcon = categoryIcon(product.category);
  const img = product.images[0] ?? product.variants.find((v) => v.images.length)?.images[0];
  return (
    <article className="pcard">
      <Link href={`/product/${product.slug}`} className="img" aria-label={product.title}>
        {img ? (
          <Image src={img} alt={product.title} fill sizes="(max-width:700px) 100vw, 360px" />
        ) : (
          <span style={{ display: "flex", height: "100%", alignItems: "center", justifyContent: "center", color: "var(--accent)" }}>
            <PlaceholderIcon size={52} strokeWidth={1.4} />
          </span>
        )}
      </Link>
      <div className="body">
        <span className="eyebrow" style={{ fontSize: 10 }}>{product.category}</span>
        <h3><Link href={`/product/${product.slug}`}>{product.title}</Link></h3>
        {product.shortDescription && <p className="benefit">{product.shortDescription}</p>}
        {product.variants.length > 1 && (
          <span className="dots" aria-label={`${product.variants.length} options`}>
            {product.variants.slice(0, 6).map((v, i) => <span key={i} title={v.name} />)}
          </span>
        )}
        {product.affiliateUrl ? (
          <a href={product.affiliateUrl} target="_blank" rel="sponsored nofollow noopener" className="btn">
            Check price on Amazon <ExternalLink size={15} />
          </a>
        ) : (
          <Link href={`/product/${product.slug}`} className="teal" style={{ fontSize: 13.5 }}>
            See details
          </Link>
        )}
      </div>
    </article>
  );
}
