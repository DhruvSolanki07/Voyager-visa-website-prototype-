import type { Metadata } from "next";
import Link from "next/link";
import { POSTS } from "@/data/posts";

export const metadata: Metadata = {
  title: "The Voyara blog",
  description: "Practical guides — no filler, no fear-mongering.",
};

export default function BlogPage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6">
      <h1 className="font-display text-3xl font-black tracking-tight text-ink sm:text-4xl">
        The Voyara blog
      </h1>
      <p className="mt-2 text-sm text-slate-500">
        Practical guides — no filler, no fear-mongering.
      </p>

      <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {POSTS.map((post) => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}`}
            className="rounded-2xl border border-line bg-white p-5 transition hover:-translate-y-0.5 hover:shadow-lg"
          >
            <p className="text-xs uppercase tracking-wide text-slate-500">
              <span className="text-electric-700">{post.category}</span>
              <span className="mx-1.5">·</span>
              {post.date}
            </p>
            <h2 className="mt-3 font-display text-lg font-black leading-snug text-ink">
              {post.title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-700">{post.excerpt}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
