import type { APIRoute } from "astro";
import { getCollection } from "astro:content";
import { CREDENTIALS, DIALOGUE, ENG, MGMT, mandates, products } from "../lib/content";

export const GET: APIRoute = async ({ site }) => {
  const root = import.meta.env.BASE_URL.replace(/\/$/, "");
  const sectors = await getCollection("sectors", (s) => s.data.visible);
  const paths = [
    "/",
    "/who-we-are/",
    "/what-we-do/",
    MGMT,
    ...(await mandates()).map((m) => `${MGMT}${m.id}/`),
    ENG,
    ...(await products()).map((p) => `${ENG}${p.id}/`),
    "/how-we-work/",
    CREDENTIALS,
    DIALOGUE,
    ...[
      "our-story",
      "sustainability",
      "fraud-alert",
      "careers",
      "careers/executives",
      "careers/executives/profile",
      "careers/engineers",
      "careers/engineers/profile",
      "procurement-documents",
      "imprint",
      "compliance",
      "terms-of-use",
      "privacy-policy",
    ].map((p) => `/${p}/`),
    ...sectors.map((s) => `/sectors/${s.id}/`),
  ];
  const urls = paths
    .map((p) => `<url><loc>${new URL(root + p, site)}</loc></url>`)
    .join("");
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`,
    { headers: { "Content-Type": "application/xml" } },
  );
};
