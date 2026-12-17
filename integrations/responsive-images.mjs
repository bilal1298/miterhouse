// Generates downsized copies of every image in public/images/{posts,authors}
// and a manifest of their dimensions, so templates can emit srcset/width/height.
// Output is gitignored and rebuilt on every build (incrementally — existing
// variants are skipped), so new images committed by the Publisher just work.
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const SOURCES = {
  posts: [480, 800, 1200],
  authors: [96, 192, 320],
};
const OUT_DIR = "public/images/_r";
const MANIFEST = "src/data/image-manifest.json";

async function run(logger) {
  const manifest = {};
  let generated = 0;

  for (const [dir, widths] of Object.entries(SOURCES)) {
    const srcDir = path.join("public/images", dir);
    if (!fs.existsSync(srcDir)) continue;
    const outDir = path.join(OUT_DIR, dir);
    fs.mkdirSync(outDir, { recursive: true });

    for (const file of fs.readdirSync(srcDir)) {
      if (!/\.(webp|jpe?g|png)$/i.test(file)) continue;
      const srcPath = path.join(srcDir, file);
      const { width, height } = await sharp(srcPath).metadata();
      if (!width || !height) continue;

      const base = file.replace(/\.[^.]+$/, "");
      const variants = [];
      for (const w of widths) {
        if (w >= width) continue;
        const outPath = path.join(outDir, `${base}-${w}.webp`);
        if (!fs.existsSync(outPath)) {
          await sharp(srcPath).resize({ width: w }).webp({ quality: 78 }).toFile(outPath);
          generated++;
        }
        variants.push({ src: `/images/_r/${dir}/${base}-${w}.webp`, width: w });
      }
      manifest[`/images/${dir}/${file}`] = { width, height, variants };
    }
  }

  fs.mkdirSync(path.dirname(MANIFEST), { recursive: true });
  fs.writeFileSync(MANIFEST, JSON.stringify(manifest));
  logger.info(`${Object.keys(manifest).length} images indexed, ${generated} variants generated`);
}

export default function responsiveImages() {
  return {
    name: "responsive-images",
    hooks: {
      "astro:config:setup": async ({ logger }) => {
        await run(logger);
      },
    },
  };
}
