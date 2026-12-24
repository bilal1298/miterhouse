// Shared helpers for the Pexels hero-image scripts.
import fs from "node:fs";

export function pexelsKey() {
  if (process.env.PEXELS_API_KEY) return process.env.PEXELS_API_KEY;
  const env = fs.existsSync(".env") ? fs.readFileSync(".env", "utf8") : "";
  const key = env.match(/^PEXELS_API_KEY=(\S+)/m)?.[1];
  if (!key) throw new Error("PEXELS_API_KEY missing (set it in .env)");
  return key;
}

// Pexels photo IDs already used as a hero, read from every post's hero_credit.url.
// Pass a slug to ignore that post's own photo (so a post can re-run with the same pick).
export function usedPhotoIds(exceptSlug) {
  const ids = new Map();
  for (const f of fs.readdirSync("src/content/blog")) {
    if (!f.endsWith(".md") || f === `${exceptSlug}.md`) continue;
    const fm = fs.readFileSync(`src/content/blog/${f}`, "utf8").split("---")[1] || "";
    const id = fm.match(/pexels\.com\/photo\/[^"\s]*?-?(\d+)\/?["\s]/)?.[1];
    if (id) ids.set(id, f.replace(/\.md$/, ""));
  }
  return ids;
}

// Photographer name -> number of posts already using one of their photos as a hero.
export function usedPhotographers(exceptSlug) {
  const counts = new Map();
  for (const f of fs.readdirSync("src/content/blog")) {
    if (!f.endsWith(".md") || f === `${exceptSlug}.md`) continue;
    const fm = fs.readFileSync(`src/content/blog/${f}`, "utf8").split("---")[1] || "";
    const name = fm.match(/^hero_credit:\s*\n\s+name:\s*"?([^"\n]+)"?/m)?.[1];
    if (name) counts.set(name, (counts.get(name) || 0) + 1);
  }
  return counts;
}
