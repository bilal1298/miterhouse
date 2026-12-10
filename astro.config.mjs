import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import fs from "node:fs";
import responsiveImages from "./integrations/responsive-images.mjs";
import { siteConfig } from "./site.config.ts";
import rehypeInContentAd from "./integrations/rehype-in-content-ad.mjs";

const isDev = process.argv.includes("dev");

// Post slug → last-modified date (updated, else date) for sitemap <lastmod>
const postDates = new Map();
for (const file of fs.readdirSync("src/content/blog")) {
  if (!file.endsWith(".md")) continue;
  const fm = fs.readFileSync(`src/content/blog/${file}`, "utf8").split("---")[1] || "";
  const get = (key) => fm.match(new RegExp(`^${key}:\\s*["']?([0-9]{4}-[0-9]{2}-[0-9]{2})`, "m"))?.[1];
  const d = get("updated") || get("date");
  if (d) postDates.set(file.replace(/\.md$/, ""), d);
}

// Keep noindexed pages (pagination, search, thank-you) out of the sitemap
const excludeFromSitemap = (page) =>
  !/\/\d+\/$/.test(page) && !/\/(search|thank-you-[^/]+)\/$/.test(page);

const integrations = [
  responsiveImages(),
  sitemap({
    filter: excludeFromSitemap,
    serialize(item) {
      const slug = item.url.match(/\/blog\/([^/]+)\/$/)?.[1];
      if (slug && postDates.has(slug)) item.lastmod = new Date(postDates.get(slug)).toISOString();
      return item;
    },
  }),
];
let adapter;

if (isDev) {
  const { default: react } = await import("@astrojs/react");
  const { default: keystatic } = await import("@keystatic/astro");
  const { default: node } = await import("@astrojs/node");
  integrations.push(react(), keystatic());
  adapter = node({ mode: "standalone" });
}

export default defineConfig({
  site: siteConfig.siteUrl,
  adapter,
  integrations,
  markdown: {
    rehypePlugins: [rehypeInContentAd],
    shikiConfig: { theme: "github-light" },
  },
});
