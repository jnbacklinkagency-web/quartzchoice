"use client";
import Image from "next/image";
import { useMemo, useState } from "react";
import { Check, ExternalLink, Info, Play, X, ZoomIn } from "lucide-react";
import { categoryIcon } from "./icons";
import type { Product } from "@/lib/products";
import { SITE } from "@/lib/site";

export default function ProductDetail({ product }: { product: Product }) {
  const PlaceholderIcon = categoryIcon(product.category);
  const [variantIdx, setVariantIdx] = useState(0);
  const [imgIdx, setImgIdx] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const [videoIdx, setVideoIdx] = useState(-1);

  const variant = product.variants[variantIdx];
  const images = useMemo(() => {
    // Selected variant's images first, then the full gallery (unlimited).
    const list = [...(variant?.images ?? []), ...product.images];
    return [...new Set(list)];
  }, [product.images, variant]);
  const current = images[Math.min(imgIdx, Math.max(images.length - 1, 0))];
  const affiliateUrl = variant?.affiliateUrl || product.affiliateUrl;

  const cta = affiliateUrl ? (
    <a href={affiliateUrl} target="_blank" rel="sponsored nofollow noopener" className="btn">
      Check price on Amazon <ExternalLink size={17} />
    </a>
  ) : null;

  return (
    <>
      <div className="product-layout">
        <div>
          <div className={`gallery-main${zoomed ? " zoomed" : ""}`}
            onClick={() => current && setZoomed(!zoomed)}
            role="button" tabIndex={0} aria-label={zoomed ? "Zoom out" : "Zoom in"}
            onKeyDown={(e) => e.key === "Enter" && current && setZoomed(!zoomed)}>
            {current ? (
              <Image src={current} alt={product.title} fill priority
                sizes="(max-width:900px) 100vw, 560px" />
            ) : (
              <span style={{ display: "flex", height: "100%", alignItems: "center", justifyContent: "center", color: "var(--accent)" }}>
                <PlaceholderIcon size={76} strokeWidth={1.2} />
              </span>
            )}
            {current && (
              <span className="icon-btn" style={{ position: "absolute", right: 14, bottom: 14, background: "var(--surface)" }}>
                <ZoomIn size={18} />
              </span>
            )}
          </div>
          {images.length > 1 && (
            <div className="thumbs">
              {images.map((src, i) => (
                <button key={src + i} className={i === imgIdx ? "on" : ""}
                  onClick={() => { setImgIdx(i); setZoomed(false); }}
                  aria-label={`View image ${i + 1}`}>
                  <Image src={src} alt="" fill sizes="72px" />
                </button>
              ))}
            </div>
          )}
          {product.videoUrls.length > 0 && (
            <div style={{ marginTop: 22 }}>
              {videoIdx >= 0 ? (
                <video key={product.videoUrls[videoIdx]} src={product.videoUrls[videoIdx]}
                  controls autoPlay playsInline />
              ) : null}
              <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: videoIdx >= 0 ? 12 : 0 }}>
                {product.videoUrls.map((_, i) => (
                  <button key={i} className={`swatch${i === videoIdx ? " on" : ""}`}
                    onClick={() => setVideoIdx(i)}>
                    <Play size={15} style={{ verticalAlign: -2 }} /> Video {i + 1}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        <div>
          <span className="eyebrow">{product.category}{product.subcategory ? ` · ${product.subcategory}` : ""}</span>
          <h1 style={{ fontSize: "clamp(30px,4vw,44px)", margin: "12px 0" }}>{product.title}</h1>
          {product.brand && <p className="muted" style={{ marginTop: 0 }}>by {product.brand}</p>}
          {product.shortDescription && <p style={{ fontSize: 17 }}>{product.shortDescription}</p>}

          {product.variants.length > 0 && (
            <>
              <label>Choose an option{variant?.name ? `: ${variant.name}` : ""}</label>
              <div className="swatches">
                {product.variants.map((v, i) => (
                  <button key={v.name + i} className={`swatch${i === variantIdx ? " on" : ""}`}
                    onClick={() => { setVariantIdx(i); setImgIdx(0); setZoomed(false); }}
                    aria-pressed={i === variantIdx}>
                    {v.name || `Option ${i + 1}`}
                  </button>
                ))}
              </div>
            </>
          )}

          {(product.pros.length > 0 || product.cons.length > 0) && (
            <div className="proscons" style={{ marginTop: 30 }}>
              {product.pros.length > 0 && (
                <div className="pro">
                  <h3>What we like</h3>
                  <ul>{product.pros.map((p) => <li key={p}><Check size={17} /> {p}</li>)}</ul>
                </div>
              )}
              {product.cons.length > 0 && (
                <div className="con">
                  <h3>Good to know</h3>
                  <ul>{product.cons.map((c) => <li key={c}><X size={17} /> {c}</li>)}</ul>
                </div>
              )}
            </div>
          )}
        </div>

        <aside className="buybox" aria-label="Buy on Amazon">
          <p style={{ margin: "0 0 6px", fontSize: 14 }}>
            See the current price and availability on Amazon.
          </p>
          <p className="muted" style={{ margin: "0 0 16px", fontSize: 13 }}>
            {variant?.name ? `Selected: ${variant.name}` : "Ships and sold via Amazon checkout."}
          </p>
          {cta ?? <p className="muted" style={{ fontSize: 13.5 }}>Amazon link coming soon.</p>}
          <p className="fine">
            <Info size={15} />
            <span>{SITE.disclosure} Price and availability can change on Amazon.</span>
          </p>
        </aside>
      </div>

      {product.longDescription && (
        <section className="prose" style={{ paddingBottom: 20 }}>
          <h2>About this pick</h2>
          {product.longDescription.split(/\n+/).map((para, i) => <p key={i}>{para}</p>)}
        </section>
      )}

      {product.specs.length > 0 && (
        <section className="panel" style={{ marginBottom: 40, maxWidth: 860 }}>
          <h2>Specifications</h2>
          <table className="specs">
            <tbody>
              {product.specs.map((s) => (
                <tr key={s.key}><td>{s.key}</td><td>{s.value}</td></tr>
              ))}
            </tbody>
          </table>
        </section>
      )}

      {cta && <div className="sticky-cta">{cta}</div>}
    </>
  );
}
