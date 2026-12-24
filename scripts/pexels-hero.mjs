// Turn a chosen Pexels photo into a post's hero image.
// Usage: node scripts/pexels-hero.mjs <slug> <pexelsPhotoId> "<alt text>"
//
// - downloads the photo, smart-crops to 1600x900, encodes WebP (stepping quality down until <= 190 KB)
// - strips ALL source metadata (camera EXIF, GPS, ICC profile, XMP) and writes our own:
//   EXIF ImageDescription/Artist/Copyright + XMP dc:title/description/creator/rights + license URL
// - writes public/images/posts/<slug>.webp
// - upserts hero_image, hero_alt and hero_credit into src/content/blog/<slug>.md (if it exists)
// - refuses a photo already used as another post's hero
import fs from "node:fs";
import sharp from "sharp";
import { pexelsKey, usedPhotoIds } from "./pexels-lib.mjs";

const [slug, id, alt] = process.argv.slice(2);
if (!slug || !/^\d+$/.test(id || "") || !alt) {
  console.error('Usage: node scripts/pexels-hero.mjs <slug> <pexelsPhotoId> "<alt text>"');
  process.exit(1);
}
if (alt.length < 20 || alt.length > 160) throw new Error(`Alt text should be 20-160 chars (got ${alt.length})`);
const clash = usedPhotoIds(slug).get(id);
if (clash) throw new Error(`Photo ${id} is already the hero of "${clash}". Pick another.`);

const res = await fetch(`https://api.pexels.com/v1/photos/${id}`, { headers: { Authorization: pexelsKey() } });
if (!res.ok) throw new Error(`Pexels photo lookup failed: ${res.status}`);
const photo = await res.json();
const credit = { name: photo.photographer, url: photo.url };

// Ask the Pexels CDN for a 2400px-wide copy (plenty for a 1600px crop, far smaller than the original)
const srcUrl = `${photo.src.original}?auto=compress&cs=tinysrgb&w=2400`;
const input = Buffer.from(await (await fetch(srcUrl)).arrayBuffer());

const xml = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const rights = `Photo by ${credit.name} on Pexels. Pexels License: https://www.pexels.com/license/`;
const xmp =
  `<?xpacket begin="\uFEFF" id="W5M0MpCehiHzreSzNTczkc9d"?>` +
  `<x:xmpmeta xmlns:x="adobe:ns:meta/"><rdf:RDF xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#">` +
  `<rdf:Description rdf:about="" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:xmpRights="http://ns.adobe.com/xap/1.0/rights/" xmlns:photoshop="http://ns.adobe.com/photoshop/1.0/">` +
  `<dc:title><rdf:Alt><rdf:li xml:lang="x-default">${xml(alt)}</rdf:li></rdf:Alt></dc:title>` +
  `<dc:description><rdf:Alt><rdf:li xml:lang="x-default">${xml(alt)}</rdf:li></rdf:Alt></dc:description>` +
  `<dc:creator><rdf:Seq><rdf:li>${xml(credit.name)}</rdf:li></rdf:Seq></dc:creator>` +
  `<dc:rights><rdf:Alt><rdf:li xml:lang="x-default">${xml(rights)}</rdf:li></rdf:Alt></dc:rights>` +
  `<photoshop:Credit>${xml(credit.name)} / Pexels</photoshop:Credit>` +
  `<photoshop:Source>${xml(credit.url)}</photoshop:Source>` +
  `<xmpRights:WebStatement>https://www.pexels.com/license/</xmpRights:WebStatement>` +
  `</rdf:Description></rdf:RDF></x:xmpmeta><?xpacket end="w"?>`;

const MAX = 190 * 1024;
let out, q, width = 1600;
const attempts = [[1600, 80], [1600, 76], [1600, 72], [1600, 68], [1600, 64], [1600, 60], [1600, 55], [1440, 60], [1440, 55], [1280, 55]];
for ([width, q] of attempts) {
  // sharp drops all input metadata unless told to keep it; withExif/withXmp add only ours
  out = await sharp(input)
    .rotate() // honour camera orientation before the EXIF is discarded
    .resize(width, Math.round((width * 9) / 16), { fit: "cover", position: sharp.strategy.attention })
    .toColourspace("srgb")
    .webp({ quality: q, effort: 6, smartSubsample: true })
    .withExif({ IFD0: { ImageDescription: alt, Artist: credit.name, Copyright: rights } })
    .withXmp(xmp)
    .toBuffer();
  if (out.length <= MAX) break;
}
const dest = `public/images/posts/${slug}.webp`;
fs.writeFileSync(dest, out);

// Verify: only our metadata survived
const meta = await sharp(out).metadata();
if (meta.icc || meta.iptc || meta.width !== width) throw new Error("Unexpected output metadata/size");

// Upsert frontmatter
const mdPath = `src/content/blog/${slug}.md`;
if (fs.existsSync(mdPath)) {
  const md = fs.readFileSync(mdPath, "utf8");
  const end = md.indexOf("\n---", 3);
  let fm = md.slice(0, end);
  const body = md.slice(end);
  fm = fm.replace(/^hero_image:.*\n?/m, "").replace(/^hero_alt:.*\n?/m, "").replace(/^hero_credit:.*\n(?:[ \t]+.*\n?)*/m, "");
  fm = fm.replace(/\n?$/, "");
  const y = (s) => JSON.stringify(s);
  fm += `\nhero_image: /images/posts/${slug}.webp\nhero_alt: ${y(alt)}\nhero_credit:\n  name: ${y(credit.name)}\n  url: ${y(credit.url)}`;
  fs.writeFileSync(mdPath, fm + body);
}
if (out.length > MAX) throw new Error(`Still ${(out.length / 1024) | 0} KB at ${width}px q${q}; pick a less busy photo`);
console.log(`${dest}  ${width}px  ${(out.length / 1024).toFixed(0)} KB  q=${q}  credit=${credit.name} ${credit.url}`);
