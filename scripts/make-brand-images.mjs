// One-off: renders the square logo and default social share image from site.config.ts.
// Re-run after changing the site name, tagline or theme colors:  node scripts/make-brand-images.mjs
import fs from "node:fs";
import sharp from "sharp";

const src = fs.readFileSync("site.config.ts", "utf8");
const pick = (key) => src.match(new RegExp(`${key}:\\s*"([^"]*)"`))[1];
const name = pick("name");
const tagline = pick("tagline");
const paper = pick("paper");
const ink = pick("ink");
const accent = pick("accent");
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/'/g, "&#39;");

const logo = `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 100 100">
  <rect width="100" height="100" rx="12" fill="${ink}"/>
  <text x="50" y="68" font-family="Helvetica, Arial, sans-serif" font-size="52" font-weight="800" text-anchor="middle" fill="${paper}">${esc(name[0])}</text>
</svg>`;

// wrap tagline to ~48 chars per line
const words = tagline.split(" ");
const lines = [""];
for (const w of words) {
  if ((lines.at(-1) + " " + w).trim().length > 48) lines.push(w);
  else lines[lines.length - 1] = (lines.at(-1) + " " + w).trim();
}
const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
  <rect width="1200" height="630" fill="${paper}"/>
  <rect x="60" y="60" width="1080" height="510" fill="none" stroke="${ink}" stroke-width="2"/>
  <rect x="100" y="150" width="80" height="6" fill="${accent}"/>
  <text x="100" y="300" font-family="Georgia, serif" font-size="120" font-weight="700" fill="${ink}">${esc(name)}</text>
  ${lines.map((l, i) => `<text x="100" y="${385 + i * 52}" font-family="Georgia, serif" font-style="italic" font-size="40" fill="${ink}">${esc(l)}</text>`).join("\n  ")}
</svg>`;

await sharp(Buffer.from(logo)).png().toFile("public/images/brand/logo-512.png");
await sharp(Buffer.from(og)).png({ compressionLevel: 9 }).toFile("public/images/brand/og-default.png");
console.log("wrote public/images/brand/logo-512.png and og-default.png");
