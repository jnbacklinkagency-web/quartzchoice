"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ChevronDown, Menu, Moon, Search, Sun, X } from "lucide-react";
import { categoryIcon } from "./icons";
import { slugify } from "@/lib/site";

export default function Header({ categories }: { categories: string[] }) {
  const [shrunk, setShrunk] = useState(false);
  const [open, setOpen] = useState(false);
  const [light, setLight] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("qc-theme");
    const isLight = saved === "light";
    setLight(isLight);
    document.documentElement.dataset.theme = isLight ? "light" : "dark";
    const onScroll = () => setShrunk(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toggleTheme = () => {
    const next = !light;
    setLight(next);
    document.documentElement.dataset.theme = next ? "light" : "dark";
    localStorage.setItem("qc-theme", next ? "light" : "dark");
  };

  return (
    <>
      <header className={`site${shrunk ? " shrunk" : ""}`}>
        <div className="wrap header-in">
          <button className="icon-btn burger" aria-label="Open menu" onClick={() => setOpen(true)}>
            <Menu size={20} />
          </button>
          <Link href="/" className="logo" aria-label="Quartz Choice home">
            <Image className="dark" src="/logo-dark.svg" alt="Quartz Choice" width={240} height={80} priority />
            <Image className="light" src="/logo-light.svg" alt="Quartz Choice" width={240} height={80} priority />
          </Link>
          <nav className="main" aria-label="Main">
            <span className="has-mega">
              <button aria-haspopup="true">Categories <ChevronDown size={15} /></button>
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
                      <Icon size={19} /> {c}
                    </Link>
                  );
                })}
              </span>
            </span>
            <Link href="/comparisons">Comparisons</Link>
            <Link href="/guides">Buying Guides</Link>
            <Link href="/about">About</Link>
          </nav>
          <div className="header-actions">
            <Link href="/search" className="icon-btn" aria-label="Search">
              <Search size={19} />
            </Link>
            <button className="icon-btn" onClick={toggleTheme}
              aria-label={light ? "Switch to dark mode" : "Switch to light mode"}>
              {light ? <Moon size={19} /> : <Sun size={19} />}
            </button>
          </div>
        </div>
      </header>
      <div className={`mobile-menu${open ? " open" : ""}`} onClick={() => setOpen(false)}>
        <div className="mobile-panel" onClick={(e) => e.stopPropagation()}>
          <button className="icon-btn" aria-label="Close menu" onClick={() => setOpen(false)}>
            <X size={20} />
          </button>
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
          <Link href="/search" onClick={() => setOpen(false)}><Search size={18} /> Search</Link>
          <Link href="/about" onClick={() => setOpen(false)}>About</Link>
          <Link href="/contact" onClick={() => setOpen(false)}>Contact</Link>
        </div>
      </div>
    </>
  );
}
