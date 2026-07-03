import { Suspense } from "react";
import type { Metadata } from "next";

import { ListingsPageContent } from "@/components/listings/listings-page-content";

export const metadata: Metadata = {
  title: "Property Listings",
  description: "Browse villas, penthouses, apartments, and estates available for sale or rent with AKHIL Estates.",
};

export default function ListingsPage() {
  return (
    <div className="pt-32">
      <div className="section-container pb-8">
        <p className="text-sm font-semibold uppercase tracking-[0.15em] text-primary">Listings</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">Find your extraordinary home</h1>
        <p className="mt-4 max-w-2xl text-muted-foreground">
          Explore our curated inventory of villas, penthouses, apartments, and estates across the nation&apos;s most
          desirable markets.
        </p>
      </div>
      <Suspense fallback={<div className="section-container py-24 text-center text-muted-foreground">Loading listings…</div>}>
        <ListingsPageContent />
      </Suspense>
    </div>
  );
}
