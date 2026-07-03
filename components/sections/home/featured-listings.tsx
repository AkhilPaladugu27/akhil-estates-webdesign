import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { getFeaturedProperties } from "@/data/properties";
import { PropertyCard } from "@/components/property/property-card";
import { SectionHeading } from "@/components/sections/home/section-heading";
import { StaggerContainer, StaggerItem } from "@/components/motion/stagger";
import { Button } from "@/components/ui/button";

export function FeaturedListings() {
  const properties = getFeaturedProperties();

  return (
    <section id="featured" className="section-container py-24 lg:py-32">
      <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
        <SectionHeading
          eyebrow="Featured Listings"
          title="Handpicked homes, exceptional standards."
          description="A curated selection of our most remarkable properties currently available across the country's finest addresses."
        />
        <Button variant="outline" asChild className="gap-2">
          <Link href="/listings">
            View All Listings <ArrowUpRight className="size-4" />
          </Link>
        </Button>
      </div>

      <StaggerContainer className="mt-14 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {properties.map((property, i) => (
          <StaggerItem key={property.id}>
            <PropertyCard property={property} index={i} />
          </StaggerItem>
        ))}
      </StaggerContainer>
    </section>
  );
}
