// Builds Pinterest pin images (1000x1500 JPG) and a pin-copy CSV for published posts.
//
//   node scripts/pinterest-pins.mjs                 # every published post missing a pin
//   node scripts/pinterest-pins.mjs --all           # rebuild every published post's pin
//   node scripts/pinterest-pins.mjs slug-a slug-b   # just these posts
//
// Images → public/pins/<slug>.jpg (served at https://<domain>/pins/<slug>.jpg, usable as a
// bulk-upload Media URL). Copy → pins.csv in the repo root (gitignored working file).
// Renders HTML with the site's own fonts/colours via a local Playwright Chromium.
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { createRequire } from "node:module";
import { siteConfig } from "../site.config.ts";

const ROOT = process.cwd();
const OUT = path.join(ROOT, "public/pins");
const require = createRequire(import.meta.url);

function loadPlaywright() {
  for (const id of ["playwright-core", "playwright"]) {
    try { return require(id); } catch {}
  }
  const npx = path.join(os.homedir(), ".npm/_npx");
  for (const d of fs.existsSync(npx) ? fs.readdirSync(npx) : []) {
    const p = path.join(npx, d, "node_modules/playwright-core");
    if (fs.existsSync(p)) return require(p);
  }
  throw new Error("playwright-core not found — run `npx playwright install chromium` once");
}

const posts = fs.readdirSync("src/content/blog").filter((f) => f.endsWith(".md")).map((f) => {
  const raw = fs.readFileSync(`src/content/blog/${f}`, "utf8");
  const fm = raw.split(/^---$/m)[1];
  const get = (k) => fm.match(new RegExp(`^${k}:\\s*(.*)$`, "m"))?.[1].trim().replace(/^["']|["']$/g, "");
  const tags = (fm.match(/^tags:\s*\[(.*)\]/m)?.[1] || "").split(",").map((t) => t.trim().replace(/^["']|["']$/g, "")).filter(Boolean);
  return { slug: f.replace(/\.md$/, ""), title: get("title"), description: get("description"), category: get("category"),
    hero: get("hero_image") || `/images/posts/${f.replace(/\.md$/, "")}.webp`, draft: /^draft:\s*true/m.test(fm), tags };
}).filter((p) => !p.draft);

// Board = one Pinterest board per topic. Category first, then keyword overrides.
const BOARDS = {
  hvac: "Furnace, AC & Heat Pump Repair",
  plumbing: "Plumbing & Water Heater Fixes",
  electrical: "Home Electrical Basics",
  exterior: "Roofing, Siding & Gutters",
  openings: "Windows, Entry Doors & Garage Doors",
  basement: "Basement, Crawl Space & Foundation",
  water: "Water Damage & Drywall Repair",
  basics: "Home Repair Basics",
};
function board(p) {
  const s = `${p.slug} ${p.tags.join(" ")}`;
  if (/^(essential-tools|when-to-call-a-plumber|1980s-home)/.test(p.slug)) return BOARDS.basics;
  if (/water-damage|flood|mold|water-stain|drywall|leak-repair|preventing-water/.test(s)) return BOARDS.water;
  if (p.category === "heating-cooling") return BOARDS.hvac;
  if (/electric|breaker|panel|outlet|smoke-detector|wiring|smart-home|generator|240v|cable/.test(s)) return BOARDS.electrical;
  if (p.category === "plumbing-electrical") return BOARDS.plumbing;
  if (p.category === "roofing-exterior") return BOARDS.exterior;
  if (p.category === "windows-doors") return BOARDS.openings;
  if (p.category === "basement-attic") return BOARDS.basement;
  if (p.category === "painting-walls") return BOARDS.water;
  return BOARDS.basics;
}

const catName = (slug) => siteConfig.categories.find((c) => c.toLowerCase().replace(/&/g, "").replace(/\s+/g, "-").replace(/-+/g, "-") === slug) || "";
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
const fontsCss = fs.readFileSync("src/styles/fonts.css", "utf8").replaceAll("url(/fonts/", `url(file://${ROOT}/public/fonts/`);
const t = siteConfig.theme;

function html(p) {
  const len = p.title.length;
  const size = len > 58 ? 74 : len > 44 ? 84 : 96;
  return `<!doctype html><html><head><meta charset="utf-8"><style>${fontsCss}
*{margin:0;box-sizing:border-box}
body{width:1000px;height:1500px;background:${t.paper};font-family:${t.fontLabel};overflow:hidden}
.photo{width:1000px;height:860px;background:#ccc url("file://${ROOT}/public${p.hero}") center/cover}
.panel{height:640px;padding:56px 72px 52px;display:flex;flex-direction:column;border-top:10px solid ${t.accent}}
.kicker{font-weight:700;font-size:24px;letter-spacing:.14em;text-transform:uppercase;color:${t.accent}}
h1{font-family:${t.fontDisplay};font-weight:600;font-size:${size}px;line-height:1.08;color:${t.ink};margin-top:26px;letter-spacing:-.01em;font-variation-settings:"opsz" 144}
.foot{margin-top:auto;display:flex;justify-content:space-between;align-items:baseline;border-top:2px solid ${t.ink};padding-top:20px}
.brand{font-family:${t.fontDisplay};font-weight:700;font-size:36px;color:${t.ink}}
.url{font-weight:600;font-size:24px;color:${t.muted};letter-spacing:.04em}
</style></head><body><div class="photo"></div><div class="panel">
<div class="kicker">${esc(catName(p.category) || "Home repair")}</div><h1>${esc(p.title)}</h1>
<div class="foot"><span class="brand">${esc(siteConfig.name)}</span><span class="url">${esc(siteConfig.siteUrl.replace(/^https?:\/\//, "").replace(/\/$/, ""))}</span></div>
</div></body></html>`;
}

const args = process.argv.slice(2);
const all = args.includes("--all");
const only = args.filter((a) => !a.startsWith("--"));
fs.mkdirSync(OUT, { recursive: true });
const todo = posts.filter((p) => (only.length ? only.includes(p.slug) : all || !fs.existsSync(path.join(OUT, `${p.slug}.jpg`))));

if (todo.length) {
  const { chromium } = loadPlaywright();
  let browser;
  try {
    browser = await chromium.launch();
  } catch (err) {
    // playwright-core version may not match the cached browser build; use any cached headless shell
    const cache = path.join(os.homedir(), "Library/Caches/ms-playwright");
    const shell = (fs.existsSync(cache) ? fs.readdirSync(cache) : []).filter((d) => d.startsWith("chromium_headless_shell-")).sort().reverse()
      .map((d) => path.join(cache, d, "chrome-headless-shell-mac-arm64/chrome-headless-shell")).find((p) => fs.existsSync(p));
    if (!shell) throw err;
    browser = await chromium.launch({ executablePath: shell });
  }
  const page = await browser.newPage({ viewport: { width: 1000, height: 1500 } });
  const tmp = path.join(os.tmpdir(), "miter-pin.html");
  for (const p of todo) {
    fs.writeFileSync(tmp, html(p));
    await page.goto(`file://${tmp}`);
    await page.evaluate(() => document.fonts.ready);
    const fits = await page.evaluate(() => { const h = document.querySelector("h1"); const f = document.querySelector(".foot"); return h.getBoundingClientRect().bottom < f.getBoundingClientRect().top - 16; });
    if (!fits) console.warn(`! title overflows: ${p.slug}`);
    await page.screenshot({ path: path.join(OUT, `${p.slug}.jpg`), type: "jpeg", quality: 84 });
  }
  await browser.close();
}

// Pin copy for every published post that has a pin image
const domain = siteConfig.siteUrl.replace(/\/$/, "");
const rows = posts.filter((p) => fs.existsSync(path.join(OUT, `${p.slug}.jpg`))).map((p) => ({
  slug: p.slug,
  board: board(p),
  title: p.title.slice(0, 100),
  description: `${p.description} Full guide on ${siteConfig.name}.`.slice(0, 500),
  link: `${domain}/blog/${p.slug}/`,
  media_url: `${domain}/pins/${p.slug}.jpg`,
}));
const csv = (v) => `"${String(v).replace(/"/g, '""')}"`;
fs.writeFileSync("pins.csv", ["slug,board,title,description,link,media_url", ...rows.map((r) => Object.values(r).map(csv).join(","))].join("\n") + "\n");
console.log(`${todo.length} pin image(s) rendered → public/pins/; ${rows.length} rows → pins.csv`);
