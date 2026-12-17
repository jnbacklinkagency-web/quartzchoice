export const SITE = {
  name: "Quartz Choice",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://quartzchoice.com",
  description:
    "Elegant, honest comparisons and buying guides for everyday living.",
  disclosure: "As an Amazon Associate I earn from qualifying purchases.",
};
export const slugify = (s: string) =>
  s.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
export const humanize = (s: string) =>
  s.replace(/[-_]+/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
