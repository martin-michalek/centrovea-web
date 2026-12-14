import type { APIRoute } from "astro";
import { PRODUCTION } from "../config";
export const GET: APIRoute = ({ site }) =>
  new Response(
    PRODUCTION
      ? `User-agent: *\nAllow: /\nSitemap: ${new URL("/sitemap.xml", site)}\n`
      : "User-agent: *\nDisallow: /\n",
  );
