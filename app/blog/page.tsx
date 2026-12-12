import type { Metadata } from "next";
import Link from "next/link";
import PublicShell from "@/components/PublicShell";
import { getAllPosts, formatDate } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog",
  description: "Writing by Arlind Metaj on engineering, product and building software.",
};

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <PublicShell>
      <div className="space-y-10">
        <div>
          <h1
            className="font-caveat"
            style={{ fontSize: "clamp(3rem, 9vw, 4.5rem)", lineHeight: 1.05, color: "var(--ink)" }}
          >
            Blog
          </h1>
          <p className="mt-3" style={{ color: "var(--dim)", lineHeight: 1.75 }}>
            Notes on engineering, product, and whatever I&apos;m trying to make sense of.
          </p>
        </div>

        <div style={{ borderTop: "1px solid var(--line)" }} />

        {posts.length === 0 ? (
          <p className="text-sm py-8 text-center" style={{ color: "var(--dim)" }}>
            First post coming soon.
          </p>
        ) : (
          <ul className="space-y-4">
            {posts.map((post) => (
              <li key={post.slug}>
                <Link href={`/blog/${post.slug}`} className="proj-card block rounded-xl p-5">
                  <div
                    className="flex items-center gap-2 text-xs"
                    style={{ color: "var(--dim)" }}
                  >
                    <time dateTime={post.date}>{formatDate(post.date)}</time>
                    <span>·</span>
                    <span>{post.readingMinutes} min read</span>
                  </div>
                  <h2 className="mt-2 font-semibold text-base" style={{ color: "var(--ink)" }}>
                    {post.title}
                  </h2>
                  {post.description && (
                    <p className="mt-1.5 text-sm" style={{ color: "var(--dim)", lineHeight: 1.65 }}>
                      {post.description}
                    </p>
                  )}
                  {post.tags.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {post.tags.map((t) => (
                        <span
                          key={t}
                          className="px-2 py-0.5 rounded-md text-xs"
                          style={{ background: "var(--hi)", color: "var(--dim)", border: "1px solid var(--line)" }}
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  )}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </PublicShell>
  );
}
