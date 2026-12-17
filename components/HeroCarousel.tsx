"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Gem,
  LayoutGrid,
  Scale,
  type LucideIcon,
} from "lucide-react";

type Slide = {
  eyebrow: string;
  title: React.ReactNode;
  text: string;
  cta: string;
  href: string;
  Icon: LucideIcon;
  className: string;
};

const SLIDES: Slide[] = [
  {
    eyebrow: "Quartz Choice",
    title: <>Beautiful things,<br /><em>chosen with care.</em></>,
    text: "Honest comparisons and buying guides across home, beauty, tech and everyday living — every pick researched, nothing invented.",
    cta: "Browse categories",
    href: "/categories",
    Icon: Gem,
    className: "slide-brand",
  },
  {
    eyebrow: "Shop by category",
    title: <>Every category,<br /><em>one standard.</em></>,
    text: "Home, beauty, tech, kitchen and more — each category curated with the same honest, no-nonsense standard.",
    cta: "Explore categories",
    href: "/categories",
    Icon: LayoutGrid,
    className: "slide-cats",
  },
  {
    eyebrow: "Comparisons",
    title: <>Side by side,<br /><em>no guesswork.</em></>,
    text: "Head-to-head tables with specs, pros and trade-offs in plain English, so you can choose once and choose well.",
    cta: "Compare picks",
    href: "/comparisons",
    Icon: Scale,
    className: "slide-compare",
  },
  {
    eyebrow: "Buying guides",
    title: <>Know what to buy,<br /><em>and what to skip.</em></>,
    text: "What to look for, what to avoid, and who each pick suits — clear guidance before you spend a penny.",
    cta: "Read the guides",
    href: "/guides",
    Icon: BookOpen,
    className: "slide-guides",
  },
];

export default function HeroCarousel() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchX = useRef<number | null>(null);

  const go = useCallback(
    (next: number) => setIndex((next + SLIDES.length) % SLIDES.length),
    [],
  );

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % SLIDES.length), 5500);
    return () => clearInterval(id);
  }, [paused]);

  return (
    <section
      className="hero-carousel"
      role="region"
      aria-roledescription="carousel"
      aria-label="Featured"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onTouchStart={(e) => {
        touchX.current = e.touches[0].clientX;
        setPaused(true);
      }}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(dx) > 48) go(index + (dx < 0 ? 1 : -1));
        touchX.current = null;
        setPaused(false);
      }}
    >
      <div
        className="hero-track"
        style={{ transform: `translateX(-${index * 100}%)` }}
      >
        {SLIDES.map((slide, i) => (
          <div
            key={slide.eyebrow}
            className={`hero-slide ${slide.className}`}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${SLIDES.length}: ${slide.eyebrow}`}
            aria-hidden={i !== index}
          >
            <slide.Icon className="hero-slide-icon" size={300} strokeWidth={0.6} aria-hidden />
            <span className="eyebrow">{slide.eyebrow}</span>
            {i === 0 ? <h1>{slide.title}</h1> : <h2 className="hero-title">{slide.title}</h2>}
            <p>{slide.text}</p>
            <div className="cta">
              <Link href={slide.href} className="btn" tabIndex={i === index ? 0 : -1}>
                {slide.cta} <ArrowRight size={17} />
              </Link>
            </div>
          </div>
        ))}
      </div>

      <button
        type="button"
        className="hero-arrow prev"
        aria-label="Previous slide"
        onClick={() => go(index - 1)}
      >
        <ChevronLeft size={26} />
      </button>
      <button
        type="button"
        className="hero-arrow next"
        aria-label="Next slide"
        onClick={() => go(index + 1)}
      >
        <ChevronRight size={26} />
      </button>

      <div className="hero-dots">
        {SLIDES.map((slide, i) => (
          <button
            key={slide.eyebrow}
            type="button"
            className={i === index ? "on" : ""}
            aria-label={`Go to slide ${i + 1}: ${slide.eyebrow}`}
            aria-current={i === index || undefined}
            onClick={() => go(i)}
          />
        ))}
      </div>
    </section>
  );
}
