# Quartz Choice

Elegant Amazon affiliate site (Design B — Noir Quartz: black/gold dark-first,
ivory/antique-gold light mode). Next.js App Router + TypeScript, custom CSS,
Lucide icons only. No Tailwind/shadcn/GSAP — built-ins were simpler and lighter.

## Run locally
```bash
npm install
npm run dev        # http://localhost:3000
npm run lint && npm run typecheck && npm run build && npm start
```
Copy `.env.example` to `.env.local` to change the site URL or sheet ID.

## Product data — Google Sheet (fill this in)
Sheet: https://docs.google.com/spreadsheets/d/1yCQrBIsNrYyChaF0bvBQEVYDc1diZ5cIruChNrSZ58w/edit
First tab only. Row 1 must be these exact headers; one row per product variant.
The site re-reads the sheet every 5 minutes, so edits appear without redeploying.
Keep the sheet shared as "Anyone with the link can view".

| Column | What to put |
|---|---|
| slug | URL name, e.g. `ceramic-pour-over-set` (same slug on multiple rows = variants) |
| title | Product name |
| category | e.g. Home, Beauty, Tech, Kitchen |
| subcategory | e.g. Coffee, Skincare (used as filter chips) |
| brand | Brand name |
| short_description | One-line benefit shown on cards |
| long_description | Full description (blank line = new paragraph) |
| pros | Pipe-separated: `Sturdy build\|Easy to clean` |
| cons | Pipe-separated honest trade-offs |
| specs | Pipe-separated `Key: Value` pairs: `Material: Ceramic\|Capacity: 600 ml` |
| image_urls | Pipe-separated image URLs, unlimited (only Amazon-approved media URLs from the sheet; never scraped) |
| video_urls | Pipe-separated direct video file URLs, unlimited (optional; legacy `video_url` also works) |
| variant_name | Color/size name for this row, e.g. `Matte Black` |
| variant_image_url | Image(s) for this variant — pipe-separated if several; shown first in the gallery when the variant is selected |
| affiliate_url | Your Amazon affiliate link, unchanged (per variant if different) |
| comparison_group | Same value on products to compare, e.g. `pour-over-sets` |
| guide_slug | Same value on products in a guide, e.g. `best-coffee-gear` |
| featured | `yes` to show on the homepage edit |
| updated_date | e.g. `2026-12-17` |

Rules baked in: no prices/ratings/reviews are displayed, affiliate links keep
`rel="sponsored nofollow"`, and the Amazon Associate disclosure is site-wide.

## Newsletter + contact
Submissions are validated and saved server-side to `data/newsletter.json` and
`data/contact.json` (gitignored; duplicates handled). On Vercel the store falls back to `/tmp` so forms don't error, but records
are ephemeral there — swap `lib/store.ts` for a database/email provider
before promoting the site.

## Notes
- Logo files in `public/` are the exact selected Quartz Choice logo (not redrawn).
- Social icons in the footer link to `#` until real profile URLs are added in `components/Footer.tsx`.
