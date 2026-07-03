import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, Clock } from "lucide-react";

import { blogPosts, getPostBySlug } from "@/data/blog";
import { Badge } from "@/components/ui/badge";

export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: { images: [{ url: post.image }] },
  };
}

export default async function BlogDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const related = blogPosts.filter((p) => p.id !== post.id && p.category === post.category).slice(0, 3);

  return (
    <article className="pt-32 pb-24">
      <div className="section-container max-w-3xl">
        <Link href="/blog" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary">
          <ArrowLeft className="size-4" /> Back to Journal
        </Link>

        <Badge className="mt-6">{post.category}</Badge>
        <h1 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">{post.title}</h1>
        <div className="mt-5 flex items-center gap-5 text-sm text-muted-foreground">
          <span>By {post.author}</span>
          <span className="flex items-center gap-1.5">
            <Calendar className="size-3.5" />
            {new Date(post.date).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}
          </span>
          <span className="flex items-center gap-1.5">
            <Clock className="size-3.5" /> {post.readTime}
          </span>
        </div>
      </div>

      <div className="section-container mt-10 max-w-4xl">
        <div className="relative aspect-[16/9] overflow-hidden rounded-3xl">
          <Image src={post.image} alt={post.title} fill sizes="(max-width: 1024px) 100vw, 900px" className="object-cover" priority />
        </div>
      </div>

      <div className="section-container mt-10 max-w-3xl">
        <p className="text-lg leading-relaxed text-foreground/80">{post.content}</p>
      </div>

      {related.length > 0 && (
        <div className="section-container mt-20 max-w-3xl border-t border-border pt-12">
          <h2 className="text-xl font-semibold">More in {post.category}</h2>
          <div className="mt-6 flex flex-col gap-4">
            {related.map((p) => (
              <Link key={p.id} href={`/blog/${p.slug}`} className="group flex items-center gap-4 rounded-xl border border-border p-3 transition-colors hover:bg-accent">
                <div className="relative size-16 shrink-0 overflow-hidden rounded-lg">
                  <Image src={p.image} alt={p.title} fill sizes="64px" className="object-cover" />
                </div>
                <div>
                  <p className="font-medium transition-colors group-hover:text-primary">{p.title}</p>
                  <p className="text-xs text-muted-foreground">{p.readTime}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </article>
  );
}
