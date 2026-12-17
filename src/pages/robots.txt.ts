import type { APIRoute } from "astro";
import { siteConfig } from "../../site.config";

// Cloudflare's managed robots.txt block is prepended to this at the edge
export const GET: APIRoute = () =>
  new Response(`User-agent: *\nAllow: /\n\nSitemap: ${siteConfig.siteUrl}/sitemap-index.xml\n`, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
