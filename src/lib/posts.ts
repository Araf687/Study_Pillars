import "server-only";
import { promises as fs } from "fs";
import path from "path";
import { randomUUID } from "crypto";
import sanitizeHtml from "sanitize-html";

/**
 * ব্লগ পোস্ট সংরক্ষণ — data/posts.json ফাইলে।
 * (পরে ডাটাবেসে নিতে চাইলে শুধু এই ফাইলের read/write বদলালেই হবে।)
 */

export type PostStatus = "draft" | "published";

export type Post = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  cover: string; // ছবির URL (Drive লিংক রূপান্তরিত)
  category: string;
  tags: string[];
  author: string;
  status: PostStatus;
  featured: boolean;
  content: string; // sanitized HTML
  createdAt: string;
  updatedAt: string;
  publishedAt: string | null;
};

export type PostInput = Pick<Post, "title" | "slug" | "excerpt" | "cover" | "category" | "tags" | "author" | "status" | "featured" | "content">;

const FILE = path.join(process.cwd(), "data", "posts.json");

export const categories = ["আইসিটি", "ইংরেজি", "পড়াশোনার টিপস", "অভিভাবকদের জন্য", "ঘোষণা"];

async function readAll(): Promise<Post[]> {
  try {
    const raw = await fs.readFile(FILE, "utf8");
    const data = JSON.parse(raw);
    return Array.isArray(data) ? data : [];
  } catch (e) {
    if ((e as NodeJS.ErrnoException).code === "ENOENT") return [];
    throw e;
  }
}

// একসাথে দুটো সেভ হলে যেন একটা আরেকটাকে মুছে না দেয়
let queue: Promise<unknown> = Promise.resolve();
function withLock<T>(fn: () => Promise<T>): Promise<T> {
  const run = queue.then(fn, fn);
  queue = run.catch(() => undefined);
  return run;
}

async function writeAll(posts: Post[]) {
  await fs.mkdir(path.dirname(FILE), { recursive: true });
  const tmp = `${FILE}.${process.pid}.tmp`;
  await fs.writeFile(tmp, JSON.stringify(posts, null, 2), "utf8");
  await fs.rename(tmp, FILE);
}

const byDate = (a: Post, b: Post) =>
  (b.publishedAt ?? b.updatedAt).localeCompare(a.publishedAt ?? a.updatedAt);

export async function getAllPosts() {
  return (await readAll()).sort(byDate);
}

export async function getPublishedPosts() {
  return (await getAllPosts()).filter((p) => p.status === "published");
}

export async function getPostById(id: string) {
  return (await readAll()).find((p) => p.id === id) ?? null;
}

export async function getPostBySlug(slug: string) {
  return (await readAll()).find((p) => p.slug === slug) ?? null;
}

export function slugify(input: string) {
  return input
    .normalize("NFC")
    .toLowerCase()
    .trim()
    .replace(/[^\p{L}\p{M}\p{N}\s-]/gu, "")
    .replace(/[\s_]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 80);
}

const ALLOWED_IFRAME_SRC = /^https:\/\/(drive\.google\.com\/file\/d\/[\w-]+\/preview|www\.youtube-nocookie\.com\/embed\/[\w-]+|www\.youtube\.com\/embed\/[\w-]+)/;

export function cleanHtml(html: string) {
  return sanitizeHtml(html, {
    allowedTags: ["p", "h2", "h3", "h4", "strong", "b", "em", "i", "u", "s", "mark", "a", "ul", "ol", "li", "blockquote", "code", "pre", "hr", "br", "img", "div", "iframe"],
    allowedAttributes: {
      a: ["href", "target", "rel"],
      img: ["src", "alt", "title"],
      div: ["data-video-embed"],
      iframe: ["src", "allow", "allowfullscreen", "loading", "title"],
      "*": ["style"],
    },
    allowedStyles: { "*": { "text-align": [/^(left|right|center|justify)$/] } },
    allowedSchemes: ["http", "https", "mailto", "tel"],
    allowedIframeHostnames: ["drive.google.com", "www.youtube-nocookie.com", "www.youtube.com"],
    exclusiveFilter: (frame) => frame.tag === "iframe" && !ALLOWED_IFRAME_SRC.test(frame.attribs.src ?? ""),
    transformTags: {
      a: (tagName, attribs) => ({
        tagName,
        attribs: /^https?:/.test(attribs.href ?? "") ? { ...attribs, target: "_blank", rel: "noopener noreferrer" } : attribs,
      }),
    },
  });
}

export function plainText(html: string) {
  return sanitizeHtml(html.replace(/<\/?(p|h[1-6]|li|blockquote|pre|br|div|figcaption)[^>]*>/g, " "), { allowedTags: [], allowedAttributes: {} }).replace(/\s+/g, " ").trim();
}

function normalize(input: PostInput, existing?: Post): Omit<Post, "id" | "createdAt"> {
  const content = cleanHtml(input.content ?? "");
  const title = input.title.trim();
  const now = new Date().toISOString();
  const excerpt = input.excerpt.trim() || plainText(content).slice(0, 180);
  return {
    title,
    slug: slugify(input.slug || title) || randomUUID().slice(0, 8),
    excerpt,
    cover: input.cover.trim(),
    category: input.category.trim() || categories[0],
    tags: input.tags.map((t) => t.trim()).filter(Boolean).slice(0, 12),
    author: input.author.trim() || "Study Pillars",
    status: input.status === "published" ? "published" : "draft",
    featured: Boolean(input.featured),
    content,
    updatedAt: now,
    publishedAt: input.status === "published" ? existing?.publishedAt ?? now : existing?.publishedAt ?? null,
  };
}

function uniqueSlug(slug: string, posts: Post[], selfId?: string) {
  let s = slug;
  let n = 2;
  while (posts.some((p) => p.slug === s && p.id !== selfId)) s = `${slug}-${n++}`;
  return s;
}

export function createPost(input: PostInput) {
  return withLock(async () => {
    const posts = await readAll();
    const data = normalize(input);
    const post: Post = { id: randomUUID(), createdAt: data.updatedAt, ...data, slug: uniqueSlug(data.slug, posts) };
    if (post.featured) posts.forEach((p) => (p.featured = false));
    posts.push(post);
    await writeAll(posts);
    return post;
  });
}

export function updatePost(id: string, input: PostInput) {
  return withLock(async () => {
    const posts = await readAll();
    const i = posts.findIndex((p) => p.id === id);
    if (i === -1) return null;
    const data = normalize(input, posts[i]);
    const post: Post = { ...posts[i], ...data, slug: uniqueSlug(data.slug, posts, id) };
    if (post.featured) posts.forEach((p) => (p.featured = false));
    posts[i] = post;
    await writeAll(posts);
    return post;
  });
}

export function deletePost(id: string) {
  return withLock(async () => {
    const posts = await readAll();
    await writeAll(posts.filter((p) => p.id !== id));
  });
}

/* ── পড়ার সুবিধার জন্য ── */

export function readingMinutes(html: string) {
  const words = plainText(html).split(" ").filter(Boolean).length;
  return Math.max(1, Math.round(words / 180));
}

export type Heading = { id: string; text: string; level: 2 | 3 };

/** h2/h3 তে id বসায় (সূচিপত্রের জন্য) এবং তালিকা ফেরত দেয়। */
export function withHeadingIds(html: string): { html: string; headings: Heading[] } {
  const headings: Heading[] = [];
  const used = new Set<string>();
  const out = html.replace(/<(h[23])([^>]*)>([\s\S]*?)<\/\1>/g, (_m, tag: string, attrs: string, inner: string) => {
    const text = plainText(inner);
    let id = slugify(text) || `section-${headings.length + 1}`;
    while (used.has(id)) id += "-x";
    used.add(id);
    headings.push({ id, text, level: tag === "h2" ? 2 : 3 });
    return `<${tag}${attrs} id="${id}">${inner}</${tag}>`;
  });
  return { html: out, headings };
}

export function formatDate(iso: string | null) {
  if (!iso) return "";
  return new Intl.DateTimeFormat("bn-BD", { day: "numeric", month: "long", year: "numeric" }).format(new Date(iso));
}

export const bn = (n: number) => n.toLocaleString("bn-BD");
