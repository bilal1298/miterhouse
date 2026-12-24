// Quality gate for new posts. Usage: node scripts/check-drafts.mjs <slug> [<slug> ...]
// Exits non-zero if any ERROR is found. WARN lines need a human look but don't fail.
import fs from "node:fs";
import yaml from "js-yaml";
import { usedPhotoIds } from "./pexels-lib.mjs";

const BLOG = "src/content/blog";
const CATS = fs.readdirSync("src/content/categories").map((f) => f.replace(/\.md$/, ""));
const plan = fs.existsSync("content-map-2027.csv")
  ? fs.readFileSync("content-map-2027.csv", "utf8").split("\n").slice(1).map((l) => l.split(",")[3]).filter(Boolean)
  : [];
const existing = fs.readdirSync(BLOG).filter((f) => f.endsWith(".md")).map((f) => f.replace(/\.md$/, ""));
const known = new Set([...existing, ...plan]);

const BANNED = [
  "typically", "generally", "essentially", "in most cases", "it's worth noting", "it is worth noting",
  "comprehensive", "straightforward", "crucial", "navigating", "utilize", "utilizing", "facilitate",
  "let's dive", "dive in", "this guide covers", "in this post", "in this article", "whether you're a",
  "delve", "game-changer", "game changer", "in today's", "when it comes to", "it's important to note",
  "a testament", "in conclusion", "unlock", "elevate your", "seamlessly", "embark", "realm", "tapestry",
  "ever-evolving", "bustling", "look no further", "rest assured",
];
const BANNED_RX = [/\bleverag(e|es|ed|ing)\b(?!\s+(?:point|ratio))/i, /\blandscape\b(?![\s-]*(?:fabric|rock|lighting|timber|design|edging|architect|contractor))/i];
const WARN = ["peace of mind", "ultimately", "robust", "navigate", "it's not just", "not only", "whether or not"];
const TITLE_FORMULAS = [/:\s*what to know/i, /diy or call a pro/i, /a homeowner'?s guide/i, /costs and tips/i, /red flags and tips/i, /honest advice/i, /what to expect in \d{4}/i, /full planning guide/i, /the real deal on/i, /everything you need to know/i, /ultimate guide/i, /complete guide/i];
const BAD_OPEN = [/^when it comes to/i, /^if you'?re a homeowner/i, /^if you'?re looking to/i, /^the .{0,40} (market|industry) is/i, /^(in today'?s|nowadays)/i, /is (an )?(important|essential|crucial|complex) /i];
const TAGS_OK = new Set([
  ...fs.readdirSync("src/content/tags").map((f) => f.replace(/\.md$/, "")),
  "hvac", "furnace", "heat-pump", "mini-split", "air-conditioning", "ductwork", "hvac-repair", "troubleshooting",
  "electrical-panel", "safety", "generators", "garage-door", "garage-door-opener", "roof-repair", "roof-replacement",
  "shingles", "insurance", "crawl-space", "sump-pump", "moisture-control", "waterproofing", "foundation", "siding",
  "gutters", "exterior", "weatherproofing", "energy-efficiency", "maintenance", "water-heater", "repair-cost",
]);

let errors = 0, warns = 0;
const E = (s, m) => { errors++; console.log(`ERROR ${s}: ${m}`); };
const W = (s, m) => { warns++; console.log(`WARN  ${s}: ${m}`); };

const photoOwners = new Map();
for (const slug of process.argv.slice(2)) {
  const p = `${BLOG}/${slug}.md`;
  if (!fs.existsSync(p)) { E(slug, "file missing"); continue; }
  const raw = fs.readFileSync(p, "utf8");
  const m = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!m) { E(slug, "frontmatter not parseable"); continue; }
  let fm;
  try { fm = yaml.load(m[1]); } catch (e) { E(slug, "YAML: " + e.message.split("\n")[0]); continue; }
  const body = m[2];

  // frontmatter
  if (!fm.title) E(slug, "no title");
  else {
    if (fm.title.length > 70) E(slug, `title ${fm.title.length} chars (max 70)`);
    else if (fm.title.length > 62) W(slug, `title ${fm.title.length} chars (aim <= 60)`);
    for (const rx of TITLE_FORMULAS) if (rx.test(fm.title)) E(slug, `formula title: ${fm.title}`);
  }
  const dl = (fm.description || "").length;
  if (dl < 120 || dl > 160) E(slug, `description ${dl} chars (need 120-160)`);
  if (fm.author !== "daniel-ware") E(slug, `author must be daniel-ware`);
  if (!CATS.includes(fm.category)) E(slug, `unknown category ${fm.category}`);
  if (!Array.isArray(fm.tags) || fm.tags.length < 3 || fm.tags.length > 6) E(slug, "tags must be 3-6");
  else for (const t of fm.tags) if (!TAGS_OK.has(t)) W(slug, `new tag "${t}" (prefer the approved list)`);
  if (fm.draft !== true) E(slug, "draft must be true");
  if (!(fm.date instanceof Date)) E(slug, "date missing/invalid");
  if (fm.slug) E(slug, "do not set a slug key (filename is the slug)");
  if (!Array.isArray(fm.faq) || fm.faq.length < 3 || fm.faq.length > 6) E(slug, "faq must have 3-6 items");
  else for (const f of fm.faq) {
    if (!f.q || !f.a) E(slug, "faq item missing q/a");
    else if (!/\d|[A-Z][a-z]+[A-Z]|[A-Z]{2,}/.test(f.a)) W(slug, `FAQ answer may lack a specific detail: "${f.q}"`);
  }
  if (fm.hero_image !== `/images/posts/${slug}.webp`) E(slug, "hero_image path wrong/missing");
  else if (!fs.existsSync(`public${fm.hero_image}`)) E(slug, "hero image file missing");
  else if (fs.statSync(`public${fm.hero_image}`).size > 200 * 1024) E(slug, "hero image > 200 KB");
  if (!fm.hero_alt || fm.hero_alt.length < 20) E(slug, "hero_alt missing/short");
  if (!fm.hero_credit?.name || !/pexels\.com\/photo\//.test(fm.hero_credit?.url || "")) E(slug, "hero_credit missing");
  else {
    const id = fm.hero_credit.url.match(/(\d+)\/?$/)?.[1];
    const other = usedPhotoIds(slug).get(id);
    if (other) E(slug, `hero photo ${id} also used by ${other}`);
  }

  // body
  const text = body.replace(/```[\s\S]*?```/g, "");
  const words = text.replace(/[#>*_|`\-\[\]()]/g, " ").split(/\s+/).filter(Boolean).length;
  if (words < 1100) E(slug, `body only ${words} words`);
  else if (words > 3200) W(slug, `body ${words} words (long)`);
  if (/^#\s/m.test(body)) E(slug, "H1 in body (the layout renders the title)");
  const h2 = (body.match(/^##\s/gm) || []).length;
  if (h2 < 4) W(slug, `only ${h2} H2 sections`);
  const firstPara = body.trim().split(/\n\s*\n/)[0].replace(/[*_]/g, "");
  for (const rx of BAD_OPEN) if (rx.test(firstPara.split(/(?<=[.!?])\s/)[0])) E(slug, `weak opening: "${firstPara.slice(0, 90)}"`);

  const lower = (fm.title + " " + fm.description + " " + text + " " + (fm.faq || []).map((f) => f.q + " " + f.a).join(" ")).toLowerCase();
  for (const b of BANNED) if (lower.includes(b)) E(slug, `banned phrase "${b}"`);
  for (const rx of BANNED_RX) if (rx.test(lower)) E(slug, `banned word ${rx}`);
  for (const w of WARN) if (lower.includes(w)) W(slug, `watch phrase "${w}"`);
  const fp = text.replace(/\]\([^)]*\)/g, "]").replace(/https?:\/\/\S+/g, "").replace(/"[^"\n]*"|“[^”\n]*”/g, "").match(/\b(I|I'm|I've|I'd|I'll|me|my|mine|we|we're|we've|our|ours|us)\b/g);
  if (fp) E(slug, `first-person words outside quotes: ${[...new Set(fp)].join(", ")}`);
  const em = (text.match(/—/g) || []).length;
  if (em > words / 120) W(slug, `${em} em dashes (heavy; vary punctuation)`);

  // links
  const links = [...body.matchAll(/\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g)].map((x) => x[1]);
  const internal = links.filter((l) => l.startsWith("/"));
  const external = links.filter((l) => /^https?:/.test(l));
  const seen = new Set();
  for (const l of internal) {
    const s = l.match(/^\/blog\/([a-z0-9-]+)\/(#[\w-]+)?$/)?.[1];
    if (!s) { E(slug, `bad internal link format ${l} (use /blog/<slug>/)`); continue; }
    if (s === slug) E(slug, "links to itself");
    if (!known.has(s)) E(slug, `internal link to unknown post ${s}`);
    if (seen.has(s)) W(slug, `links ${s} more than once`);
    seen.add(s);
  }
  if (seen.size < 3) E(slug, `only ${seen.size} internal links (need >= 3)`);
  if (external.length < 1) W(slug, "no external source links");
  for (const l of external) if (/miterhouse\.com/.test(l)) E(slug, `absolute self link ${l}`);
  console.log(`OK?   ${slug}: ${words} words, ${h2} H2, ${seen.size} internal, ${external.length} external, ${(fm.faq || []).length} FAQ`);
}
console.log(`\n${errors} error(s), ${warns} warning(s)`);
process.exit(errors ? 1 : 0);
