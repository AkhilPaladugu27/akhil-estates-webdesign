import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

import { blogPosts } from "@/data/blog";
import { SectionHeading } from "@/components/sections/home/section-heading";
import { StaggerContainer, StaggerItem } from "@/components/motion/stagger";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export function BlogPreview() {
  const posts = blogPosts.slice(0, 3);

  return (
    <section className="section-container py-24 lg:py-32">
      <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
        <SectionHeading
          eyebrow="The Journal"
          title="Insight for the modern homeowner."
          description="Market intelligence, design inspiration, and buying guides from our editorial team."
        />
        <Button variant="outline" asChild className="gap-2">
          <Link href="/blog">
            Visit the Journal <ArrowUpRight className="size-4" />
          </Link>
        </Button>
      </div>

      <StaggerContainer className="mt-14 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {posts.map((post) => (
          <StaggerItem key={post.id}>
            <Link href={`/blog/${post.slug}`} className="group block overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 400px"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <Badge variant="white" className="absolute left-4 top-4">{post.category}</Badge>
              </div>
              <div className="p-6">
                <p className="text-xs text-muted-foreground">
                  {new Date(post.date).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })} · {post.readTime}
                </p>
                <h3 className="mt-2 text-lg font-semibold leading-snug tracking-tight transition-colors group-hover:text-primary">
                  {post.title}
                </h3>
                <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">{post.excerpt}</p>
              </div>
            </Link>
          </StaggerItem>
        ))}
      </StaggerContainer>
    </section>
  );
}
