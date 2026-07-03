import type { Metadata } from "next";
import { BlogList } from "@/components/blog/blog-list";

export const metadata: Metadata = {
  title: "The Journal",
  description: "Market insight, buying guides, and design inspiration from the AKHIL Estates editorial team.",
};

export default function BlogPage() {
  return (
    <div className="pt-32 pb-24">
      <div className="section-container pb-12">
        <p className="text-sm font-semibold uppercase tracking-[0.15em] text-primary">The Journal</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">Insight for the modern homeowner</h1>
        <p className="mt-4 max-w-2xl text-muted-foreground">
          Market intelligence, design inspiration, and buying guides from our editorial team.
        </p>
      </div>
      <div className="section-container">
        <BlogList />
      </div>
    </div>
  );
}
