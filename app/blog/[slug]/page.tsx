import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PublicShell from "@/components/PublicShell";
import { getAllPosts, getPost, formatDate } from "@/lib/blog";

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.description,
    openGraph: {
      type: "article",
      title: post.title,
      description: post.description,
      publishedTime: post.date,
      url: `/blog/${post.slug}`,
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  return (
    <PublicShell>
      <article className="space-y-8">
        <Link
          href="/blog"
          className="text-sm transition-opacity hover:opacity-70"
          style={{ color: "var(--dim)" }}
        >
          ← All posts
        </Link>

        <header className="space-y-3">
          <h1
            className="font-semibold"
            style={{ fontSize: "clamp(1.75rem, 5vw, 2.4rem)", lineHeight: 1.2, color: "var(--ink)" }}
          >
            {post.title}
          </h1>
          <div className="flex items-center gap-2 text-sm" style={{ color: "var(--dim)" }}>
            <time dateTime={post.date}>{formatDate(post.date)}</time>
            <span>·</span>
            <span>{post.readingMinutes} min read</span>
          </div>
        </header>

        <div style={{ borderTop: "1px solid var(--line)" }} />

        <div className="prose-post" dangerouslySetInnerHTML={{ __html: post.html }} />
      </article>
    </PublicShell>
  );
}
