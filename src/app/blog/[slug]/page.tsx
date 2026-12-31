import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { POSTS, getPost } from "@/data/posts";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/blog/${slug}` },
  };
}

export default async function PostPage({ params }: Params) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-10 sm:px-6">
      <Link href="/blog" className="text-sm font-medium text-electric-700 hover:underline">
        ← All posts
      </Link>

      <p className="mt-6 text-xs uppercase tracking-wide text-slate-500">
        <span className="text-electric-700">{post.category}</span>
        <span className="mx-1.5">·</span>
        {post.date}
      </p>
      <h1 className="mt-2 font-display text-3xl font-black tracking-tight text-ink sm:text-4xl">
        {post.title}
      </h1>

      <div className="mt-4">
        {post.body.map((block, i) =>
          block.startsWith("## ") ? (
            <h2 key={i} className="mt-8 font-display text-xl font-black text-ink">
              {block.slice(3)}
            </h2>
          ) : (
            <p key={i} className="mt-4 text-sm leading-relaxed text-slate-700">
              {block}
            </p>
          ),
        )}
      </div>

      <p className="mt-10 rounded-2xl border border-line bg-electric-50 p-4 text-sm leading-relaxed text-slate-700">
        Requirements change without notice — always verify with official sources before travel.
      </p>
      <p className="mt-6">
        <Link href="/blog" className="text-sm font-medium text-electric-700 hover:underline">
          ← Back to the blog
        </Link>
      </p>
    </div>
  );
}
