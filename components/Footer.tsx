import Image from "next/image";
import Link from "next/link";
import { Facebook, Info, Instagram, Twitter, Youtube } from "lucide-react";
import { SITE, slugify } from "@/lib/site";

export default function Footer({ categories }: { categories: string[] }) {
  return (
    <footer className="site">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <Link href="/" className="logo" aria-label="Quartz Choice home">
              <Image className="dark" src="/logo-dark.svg" alt="Quartz Choice" width={210} height={70} />
              <Image className="light" src="/logo-light.svg" alt="Quartz Choice" width={210} height={70} />
            </Link>
            <p className="muted" style={{ maxWidth: 320, fontSize: 14.5 }}>
              Elegant, honest comparisons and buying guides for shoppers in the
              US, UK and Canada.
            </p>
            <div className="socials">
              {[
                { Icon: Instagram, label: "Instagram" },
                { Icon: Facebook, label: "Facebook" },
                { Icon: Youtube, label: "YouTube" },
                { Icon: Twitter, label: "X (Twitter)" },
              ].map(({ Icon, label }) => (
                <a key={label} href="#" aria-label={`Quartz Choice on ${label}`} className="icon-btn">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>
          <div>
            <h4>Categories</h4>
            <ul>
              <li><Link href="/categories">All categories</Link></li>
              {categories.slice(0, 6).map((c) => (
                <li key={c}><Link href={`/categories/${slugify(c)}`}>{c}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h4>Explore</h4>
            <ul>
              <li><Link href="/comparisons">Comparisons</Link></li>
              <li><Link href="/guides">Buying guides</Link></li>
              <li><Link href="/search">Search</Link></li>
              <li><Link href="/about">About us</Link></li>
              <li><Link href="/contact">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h4>Legal</h4>
            <ul>
              <li><Link href="/privacy">Privacy policy</Link></li>
              <li><Link href="/affiliate-disclosure">Affiliate disclosure</Link></li>
            </ul>
          </div>
        </div>
        <div className="disclosure">
          <Info size={17} />
          <span>
            {SITE.disclosure} Prices and availability on Amazon can change;
            always check the current price on Amazon before buying.
            <br />© {new Date().getFullYear()} Quartz Choice. All rights reserved.
          </span>
        </div>
      </div>
    </footer>
  );
}
