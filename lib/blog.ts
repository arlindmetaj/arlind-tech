import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { marked } from "marked";

const BLOG_DIR = path.join(process.cwd(), "content", "blog");

export interface PostMeta {
  slug: string;
  title: string;
  date: string;
  description: string;
  tags: string[];
  readingMinutes: number;
}

export interface Post extends PostMeta {
  html: string;
}

function isVisible(draft: unknown) {
  // Drafts show while running `npm run dev`, never in production.
  return !draft || process.env.NODE_ENV !== "production";
}

function readPost(file: string): (Post & { draft: boolean }) | null {
  const raw = fs.readFileSync(path.join(BLOG_DIR, file), "utf8");
  const { data, content } = matter(raw);
  const slug = file.replace(/\.md$/, "");
  const words = content.trim().split(/\s+/).length;
  return {
    slug,
    title: String(data.title ?? slug),
    date: data.date ? new Date(data.date).toISOString() : new Date(0).toISOString(),
    description: String(data.description ?? ""),
    tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
    readingMinutes: Math.max(1, Math.round(words / 220)),
    draft: Boolean(data.draft),
    html: marked.parse(content, { async: false }) as string,
  };
}

export function getAllPosts(): PostMeta[] {
  if (!fs.existsSync(BLOG_DIR)) return [];
  return fs
    .readdirSync(BLOG_DIR)
    .filter((f) => f.endsWith(".md") && !f.startsWith("_"))
    .map(readPost)
    .filter((p): p is NonNullable<typeof p> => !!p && isVisible(p.draft))
    .sort((a, b) => (a.date < b.date ? 1 : -1))
    .map(({ html: _html, draft: _draft, ...meta }) => meta);
}

export function getPost(slug: string): Post | null {
  if (!/^[a-z0-9-]+$/i.test(slug)) return null;
  const file = `${slug}.md`;
  if (!fs.existsSync(path.join(BLOG_DIR, file))) return null;
  const post = readPost(file);
  if (!post || !isVisible(post.draft)) return null;
  const { draft: _draft, ...rest } = post;
  return rest;
}

export function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}
