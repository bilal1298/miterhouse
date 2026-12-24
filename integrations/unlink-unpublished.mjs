// Post-build pass: unwrap internal links that point at posts with no built page
// (drafts queued for publishing, or a mistyped slug). The anchor text stays; only the <a> goes.
// Runs on the final HTML every build, so a link "switches on" automatically the day its
// target post is published (each publish commit triggers a full rebuild).
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const LINK = /<a\b[^>]*?\bhref="(?:https:\/\/miterhouse\.com)?\/blog\/([a-z0-9-]+)\/?(?:#[^"]*)?"[^>]*>([\s\S]*?)<\/a>/g;

function walk(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, out);
    else if (e.name.endsWith(".html")) out.push(p);
  }
  return out;
}

export default function unlinkUnpublished() {
  return {
    name: "unlink-unpublished",
    hooks: {
      "astro:build:done": ({ dir, logger }) => {
        const root = fileURLToPath(dir);
        const blogDir = path.join(root, "blog");
        if (!fs.existsSync(blogDir)) return;
        const published = new Set(
          fs.readdirSync(blogDir, { withFileTypes: true })
            .filter((e) => e.isDirectory() && fs.existsSync(path.join(blogDir, e.name, "index.html")))
            .map((e) => e.name),
        );
        let files = 0, links = 0;
        for (const file of walk(root)) {
          const html = fs.readFileSync(file, "utf8");
          let n = 0;
          const out = html.replace(LINK, (m, slug, inner) => (published.has(slug) ? m : (n++, inner)));
          if (n) { fs.writeFileSync(file, out); files++; links += n; }
        }
        logger.info(`unwrapped ${links} link(s) to unpublished posts in ${files} file(s)`);
      },
    },
  };
}
