import { getCollection, type CollectionEntry } from "astro:content";
import fs from "node:fs";
import path from "node:path";

export type Post = CollectionEntry<"blog">;
export type Author = CollectionEntry<"authors">;
export type Category = CollectionEntry<"categories">;
export type Tag = CollectionEntry<"tags">;

export async function getSortedPosts(): Promise<Post[]> {
  const posts = await getCollection("blog", ({ data }) => !data.draft);
  return posts.sort(
    (a, b) => b.data.date.getTime() - a.data.date.getTime()
  );
}

export async function getAuthorById(id: string): Promise<Author | undefined> {
  const authors = await getCollection("authors");
  return authors.find((a) => a.id === id);
}

export async function getAllAuthors(): Promise<Author[]> {
  return getCollection("authors");
}

export async function getCategoryById(id: string): Promise<Category | undefined> {
  const categories = await getCollection("categories");
  return categories.find((c) => c.id === id);
}

export async function getAllCategories(): Promise<Category[]> {
  return getCollection("categories");
}

export async function getTagById(id: string): Promise<Tag | undefined> {
  const tags = await getCollection("tags");
  return tags.find((t) => t.id === id);
}

export async function getAllTags(): Promise<Tag[]> {
  return getCollection("tags");
}

export async function getCategoryName(slug: string): Promise<string> {
  const cat = await getCategoryById(slug);
  return cat?.data.name || slug;
}

export async function getTagName(slug: string): Promise<string> {
  const tag = await getTagById(slug);
  return tag?.data.name || slug;
}

export async function buildCategoryMap(): Promise<Map<string, Category>> {
  const categories = await getAllCategories();
  return new Map(categories.map((c) => [c.id, c]));
}

export async function buildTagMap(): Promise<Map<string, Tag>> {
  const tags = await getAllTags();
  return new Map(tags.map((t) => [t.id, t]));
}

export const slugify = (s: string) =>
  s
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

export function categoryPath(slug: string) {
  return `/category/${slug}/`;
}
export function tagPath(slug: string) {
  return `/tag/${slug}/`;
}
export function authorPath(a: string) {
  return `/author/${slugify(a)}/`;
}
export function postPath(p: Post) {
  return `/blog/${p.id}/`;
}

export function uniqueCategories(posts: Post[]) {
  return [...new Set(posts.map((p) => p.data.category))].sort();
}
export function uniqueTags(posts: Post[]) {
  return [...new Set(posts.flatMap((p) => p.data.tags))].sort();
}

export function readingTime(body: string | undefined) {
  const words = (body || "").trim().split(/\s+/).length;
  return Math.max(1, Math.round(words / 200));
}

export function relatedPosts(current: Post, all: Post[], n: number) {
  const scored = all
    .filter((p) => p.id !== current.id)
    .map((p) => {
      let score = p.data.category === current.data.category ? 2 : 0;
      score += p.data.tags.filter((t) =>
        current.data.tags.includes(t)
      ).length;
      return { p, score };
    })
    .sort(
      (a, b) =>
        b.score - a.score ||
        b.p.data.date.getTime() - a.p.data.date.getTime()
    );
  return scored.slice(0, n).map((s) => s.p);
}

export function getHeroImage(post: Post): string | null {
  const publicDir = path.join(process.cwd(), "public");
  if (post.data.hero_image) {
    if (fs.existsSync(path.join(publicDir, post.data.hero_image))) return post.data.hero_image;
  }
  const fallback = `/images/posts/${post.id}.webp`;
  if (fs.existsSync(path.join(publicDir, fallback))) return fallback;
  return null;
}

type ManifestEntry = { width: number; height: number; variants: { src: string; width: number }[] };
let imageManifest: Record<string, ManifestEntry> | null = null;

function getImageManifest(): Record<string, ManifestEntry> {
  if (!imageManifest) {
    const file = path.join(process.cwd(), "src/data/image-manifest.json");
    imageManifest = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, "utf8")) : {};
  }
  return imageManifest!;
}

// Responsive <img> attributes from the build-time manifest (integrations/responsive-images.mjs).
// Falls back to a plain src if the image isn't in the manifest.
export function imgAttrs(src: string, sizes: string) {
  const entry = getImageManifest()[src];
  if (!entry) return { src };
  const srcset = [...entry.variants.map((v) => `${v.src} ${v.width}w`), `${src} ${entry.width}w`].join(", ");
  return { src, srcset, sizes, width: entry.width, height: entry.height };
}

export function getImageSize(src: string): { width: number; height: number } | undefined {
  const entry = getImageManifest()[src];
  return entry ? { width: entry.width, height: entry.height } : undefined;
}

// Short alt text from the hero image prompt ("A photorealistic photograph of a X being Y, with..." → "A X being Y")
export function heroAlt(prompt: string | undefined, fallback: string): string {
  if (!prompt) return fallback;
  let s = prompt.split(/[.,;]/)[0];
  s = s.replace(/^an?\s+(photorealistic|editorial|realistic|professional|high-quality|close-up)?\s*(photograph|photo|image|shot)\s+(of|showing)\s+/i, "");
  s = s.trim();
  if (s.length < 12) return fallback;
  return s.charAt(0).toUpperCase() + s.slice(1);
}

export function formatDate(d: Date, locale = "en-US") {
  return d.toLocaleDateString(locale, {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}
