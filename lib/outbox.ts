import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { CHANNELS, type Channel } from "./channels";

export type PostMeta = {
  slug: string;
  id: string;
  title: string;
  /** Optional shorter <title> for search results (the heading keeps the full title). */
  seoTitle?: string;
  channel: Channel;
  route: string;
  /** ISO date, YYYY-MM-DD */
  date: string;
  excerpt: string;
  minutes: number;
  /** Optional share image, e.g. /outbox/my-post.png in public/. Falls back to the site image. */
  image?: string;
  /** Layout sample, not a real post. Kept out of the feed and the sitemap. */
  sample: boolean;
};
export type Post = PostMeta & { content: string };

const DIR = path.join(process.cwd(), "content/outbox");

export function slugify(text: string) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function parse(file: string): Post {
  const slug = file.replace(/\.mdx?$/, "");
  const { data, content } = matter(
    fs.readFileSync(path.join(DIR, file), "utf8"),
  );
  for (const key of ["id", "title", "channel", "route", "date", "excerpt"]) {
    if (!data[key])
      throw new Error(`content/outbox/${file}: missing frontmatter "${key}"`);
  }
  if (!CHANNELS.includes(data.channel)) {
    throw new Error(
      `content/outbox/${file}: channel must be one of ${CHANNELS.join(", ")}`,
    );
  }
  const words = content.trim().split(/\s+/).length;
  return {
    slug,
    id: String(data.id),
    title: String(data.title),
    seoTitle: data.seoTitle ? String(data.seoTitle) : undefined,
    channel: data.channel,
    route: String(data.route),
    date: String(data.date),
    excerpt: String(data.excerpt),
    minutes: Math.max(1, Math.round(words / 200)),
    image: data.image ? String(data.image) : undefined,
    sample: data.sample === true,
    content,
  };
}

/** Newest first. */
export function getPosts(): Post[] {
  if (!fs.existsSync(DIR)) return [];
  return fs
    .readdirSync(DIR)
    .filter((f) => /\.mdx?$/.test(f))
    .map(parse)
    .sort((a, b) => b.date.localeCompare(a.date) || b.id.localeCompare(a.id));
}

/** Real posts only. The Outbox shows up on the site once there is at least one. */
export function getPublishedPosts(): Post[] {
  return getPosts().filter((p) => !p.sample);
}

export const hasPublishedPosts = () => getPublishedPosts().length > 0;

export function getPost(slug: string) {
  return getPosts().find((p) => p.slug === slug);
}

export function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}

/** The h2s, for the "In this message" table of contents. Ignores fenced code. */
export function getHeadings(content: string) {
  const out: { id: string; text: string }[] = [];
  let fenced = false;
  for (const line of content.split("\n")) {
    if (line.trim().startsWith("```")) fenced = !fenced;
    const m = !fenced && /^##\s+(.+?)\s*$/.exec(line);
    if (m) out.push({ id: slugify(m[1]), text: m[1] });
  }
  return out;
}

/** Question/answer pairs from <Faq q="..."> blocks, as plain text for FAQPage schema. */
export function getFaqs(content: string) {
  const plain = (s: string) =>
    s.replace(/\[([^\]]+)\]\([^)]*\)/g, "$1").replace(/[*`]/g, "").replace(/\s+/g, " ").trim();
  return [...content.matchAll(/<Faq q="([^"]+)">\s*([\s\S]*?)\s*<\/Faq>/g)].map(
    (m) => ({ q: m[1], a: plain(m[2]) }),
  );
}
