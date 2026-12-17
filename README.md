# Quartz Choice

Amazon affiliate site in a deep navy-to-teal gradient theme with cream/gold
accents (dark default, light counterpart), Amazon-style shopping UX, DM Sans + Inter. Next.js App Router + TypeScript, custom CSS,
Lucide icons only. No Tailwind/shadcn/GSAP — built-ins were simpler and lighter.

## Run locally
```bash
npm install
npm run dev        # http://localhost:3000
npm run lint && npm run typecheck && npm run build && npm start
```
Copy `.env.example` to `.env.local` to change the site URL or sheet ID.

## Product data — Google Sheet
Sheet: https://docs.google.com/spreadsheets/d/1yCQrBIsNrYyChaF0bvBQEVYDc1diZ5cIruChNrSZ58w/edit
First tab, columns: `SL | Amazon Link | My Affiliate Link | Status | Image Code` (last optional).
One row per product. The site re-reads the sheet every 5 minutes.
Keep the sheet shared as "Anyone with the link can view".

- **Amazon Link**: the product's Amazon URL. The ASIN is extracted and merged
  with researched content in `lib/products-data.ts` (title, specs, pros/cons,
  category, comparison/guide grouping). Unknown ASINs show a minimal card
  until researched content is added there.
- **My Affiliate Link**: your SiteStripe/affiliate link. When filled, every
  "Check price on Amazon" button uses it unchanged
  (`rel="sponsored nofollow noopener"`); while empty, buttons use the
  Amazon Link. Filling it later swaps buttons within ~5 minutes, no redeploy.
- **Status**: leave blank to publish; `draft`/`hidden` hides the row.
- **Image Code**: paste the SiteStripe **Image** HTML code (or a plain image
  URL) for that product; pipe-separate (`|`) several codes for a gallery.
  The image appears on the card + product page within ~5 minutes, no redeploy.
  Only Amazon-approved media (SiteStripe / PA-API); never scrape Amazon.
  Until provided, an elegant category-icon placeholder shows.

Rules baked in: no prices/ratings/reviews are displayed, and the Amazon
Associate disclosure is site-wide.

## Newsletter + contact
Submissions are validated and saved server-side to `data/newsletter.json` and
`data/contact.json` (gitignored; duplicates handled). On Vercel the store falls back to `/tmp` so forms don't error, but records
are ephemeral there — swap `lib/store.ts` for a database/email provider
before promoting the site.

## Notes
- Logo files in `public/` are the exact selected Quartz Choice logo (not redrawn).
- Social icons in the footer link to `#` until real profile URLs are added in `components/Footer.tsx`.
