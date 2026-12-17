import type { Metadata } from "next";
import { DM_Sans, Inter } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import { getProducts, categoriesOf } from "@/lib/products";
import { SITE } from "@/lib/site";
import "./globals.css";

const display = DM_Sans({ subsets: ["latin"], variable: "--font-display", display: "swap" });
const sans = Inter({ subsets: ["latin"], variable: "--font-sans", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: "Quartz Choice — Beautiful things, chosen with care", template: "%s | Quartz Choice" },
  description: SITE.description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website", siteName: SITE.name, title: "Quartz Choice",
    description: SITE.description, url: SITE.url,
    images: [{ url: "/logo-square.svg", width: 2000, height: 2000 }],
  },
  twitter: { card: "summary_large_image", title: "Quartz Choice", description: SITE.description },
  robots: { index: true, follow: true },
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const categories = categoriesOf(await getProducts());
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Organization", name: SITE.name, url: SITE.url, logo: `${SITE.url}/logo-square.svg` },
      { "@type": "WebSite", name: SITE.name, url: SITE.url,
        potentialAction: { "@type": "SearchAction",
          target: `${SITE.url}/search?q={query}`, "query-input": "required name=query" } },
    ],
  };
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <body className={`${display.variable} ${sans.variable}`}>
        <script dangerouslySetInnerHTML={{ __html: "try{if(localStorage.getItem('qc-theme-v3')==='light')document.documentElement.dataset.theme='light'}catch(e){}" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <Header categories={categories} />
        <main>{children}</main>
        <Footer categories={categories} />
        <BackToTop />
      </body>
    </html>
  );
}
