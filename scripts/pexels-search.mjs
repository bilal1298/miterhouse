// Search Pexels for hero-image candidates and build a numbered contact sheet to pick from.
// Usage: node scripts/pexels-search.mjs <slug> "<search query>" [page]
// Output: .cache/pexels/<slug>/sheet.jpg and candidates.json (id, photographer, size, Pexels alt).
// Photos already used as a hero on another post are marked USED and should not be picked.
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";
import { pexelsKey, usedPhotoIds, usedPhotographers } from "./pexels-lib.mjs";

const [slug, query, page = "1"] = process.argv.slice(2);
if (!slug || !query) {
  console.error('Usage: node scripts/pexels-search.mjs <slug> "<query>" [page]');
  process.exit(1);
}

const url = `https://api.pexels.com/v1/search?query=${encodeURIComponent(query)}&orientation=landscape&size=large&per_page=12&page=${page}`;
const res = await fetch(url, { headers: { Authorization: pexelsKey() } });
if (!res.ok) throw new Error(`Pexels search failed: ${res.status} ${await res.text()}`);
const data = await res.json();
const used = usedPhotoIds(slug);
const byPhotographer = usedPhotographers(slug);
const outDir = path.join(".cache/pexels", slug);
fs.mkdirSync(outDir, { recursive: true });

const W = 480, H = 270, COLS = 4;
const tiles = [];
const candidates = [];
for (const [i, p] of data.photos.entries()) {
  const buf = Buffer.from(await (await fetch(p.src.medium)).arrayBuffer());
  const isUsed = used.has(String(p.id));
  const label = `${i + 1}${isUsed ? " USED" : ""}`;
  const svg = Buffer.from(
    `<svg width="${W}" height="${H}"><rect x="0" y="0" width="${isUsed ? 120 : 52}" height="40" fill="${isUsed ? "#b00" : "#000"}" opacity="0.8"/>` +
      `<text x="10" y="29" font-family="Arial" font-size="26" font-weight="bold" fill="#fff">${label}</text></svg>`,
  );
  const tile = await sharp(buf).resize(W, H, { fit: "cover" }).composite([{ input: svg, top: 0, left: 0 }]).jpeg().toBuffer();
  tiles.push({ input: tile, left: (i % COLS) * W, top: Math.floor(i / COLS) * H });
  candidates.push({ n: i + 1, id: p.id, used: isUsed, photographer_heroes: byPhotographer.get(p.photographer) || 0, photographer: p.photographer, w: p.width, h: p.height, pexels_alt: p.alt, url: p.url });
}
if (!tiles.length) {
  console.log("No results. Try a broader query.");
  process.exit(0);
}
const rows = Math.ceil(tiles.length / COLS);
await sharp({ create: { width: COLS * W, height: rows * H, channels: 3, background: "#fff" } })
  .composite(tiles)
  .jpeg({ quality: 78 })
  .toFile(path.join(outDir, "sheet.jpg"));
fs.writeFileSync(path.join(outDir, "candidates.json"), JSON.stringify(candidates, null, 2));
console.log(`total_results=${data.total_results}  sheet=${path.resolve(outDir, "sheet.jpg")}`);
for (const c of candidates) console.log(`${c.n}. id=${c.id}${c.used ? " [USED]" : ""}${c.photographer_heroes ? ` [photographer already on ${c.photographer_heroes} post(s)]` : ""}  ${c.w}x${c.h}  ${c.photographer} — ${c.pexels_alt}`);
