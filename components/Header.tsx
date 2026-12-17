"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Heart, Menu, Moon, Scale, Sun, X } from "lucide-react";
import { categoryIcon } from "./icons";
import SearchBox from "./SearchBox";
import { slugify } from "@/lib/site";

export default function Header({ categories }: { categories: string[] }) {
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const isDark = localStorage.getItem("qc-theme") === "dark";
    setDark(isDark);
    document.documentElement.dataset.theme = isDark ? "dark" : "light";
  }, []);

  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.dataset.theme = next ? "dark" : "light";
    localStorage.setItem("qc-theme", next ? "dark" : "light");
  };

  return (
    <>
      <header className="site" id="top">
        <div className="wrap">
          <div className="header-in">
            <button className="icon-btn burger" aria-label="Open menu" onClick={() => setOpen(true)}>
              <Menu size={21} />
            </button>
            <Link href="/" className="logo" aria-label="Quartz Choice home">
              <Image src="/logo-dark.svg" alt="Quartz Choice" width={190} height={64} priority />
            </Link>
            <div className="header-search">
              <SearchBox variant="header" />
            </div>
            <div className="header-links">
              <Link href="/guides" className="hide-m">Today&apos;s<b>Guides</b></Link>
              <Link href="/comparisons" className="hide-m">Side-by-side<b>Comparisons</b></Link>
              <Link href="/categories" aria-label="Saved picks and categories">
                <Heart size={15} style={{ verticalAlign: -2 }} /> <b style={{ display: "inline" }}>Picks</b>
              </Link>
              <button className="icon-btn" onClick={toggleTheme}
                aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}>
                {dark ? <Sun size={19} /> : <Moon size={19} />}
              </button>
            </div>
          </div>
        </div>
        <nav className="subnav" aria-label="Categories">
          <div className="wrap subnav-in">
            <span className="has-mega">
              <button aria-haspopup="true" onClick={() => setOpen(true)}>
                <Menu size={17} /> All
              </button>
              <span className="mega">
                {categories.length === 0 && (
                  <span className="muted" style={{ padding: 10, fontSize: 14 }}>
                    Categories appear here as products are added.
                  </span>
                )}
                {categories.map((c) => {
                  const Icon = categoryIcon(c);
                  return (
                    <Link key={c} href={`/categories/${slugify(c)}`}>
                      <Icon size={18} /> {c}
                    </Link>
                  );
                })}
              </span>
            </span>
            {categories.slice(0, 8).map((c) => (
              <Link key={c} href={`/categories/${slugify(c)}`}>{c}</Link>
            ))}
            <Link href="/categories">All Categories</Link>
            <Link href="/guides">Today&apos;s Guides</Link>
            <Link href="/comparisons"><Scale size={15} /> Comparisons</Link>
            <Link href="/about">Why Trust Us</Link>
          </div>
        </nav>
      </header>
      <div className={`mobile-menu${open ? " open" : ""}`} onClick={() => setOpen(false)}>
        <div className="mobile-panel" onClick={(e) => e.stopPropagation()}>
          <div className="mobile-head">
            <span>Browse Quartz Choice</span>
            <button className="icon-btn" aria-label="Close menu" onClick={() => setOpen(false)}>
              <X size={20} />
            </button>
          </div>
          <nav aria-label="Mobile">
            <Link href="/categories" onClick={() => setOpen(false)}>All Categories</Link>
            {categories.map((c) => {
              const Icon = categoryIcon(c);
              return (
                <Link key={c} href={`/categories/${slugify(c)}`} onClick={() => setOpen(false)}>
                  <Icon size={18} /> {c}
                </Link>
              );
            })}
            <Link href="/comparisons" onClick={() => setOpen(false)}>Comparisons</Link>
            <Link href="/guides" onClick={() => setOpen(false)}>Buying Guides</Link>
            <Link href="/search" onClick={() => setOpen(false)}>Search</Link>
            <Link href="/about" onClick={() => setOpen(false)}>About</Link>
            <Link href="/contact" onClick={() => setOpen(false)}>Contact</Link>
          </nav>
        </div>
      </div>
    </>
  );
}
