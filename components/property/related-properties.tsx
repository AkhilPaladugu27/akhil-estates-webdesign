import type { Property } from "@/types";
import { PropertyCard } from "@/components/property/property-card";
import { SectionHeading } from "@/components/sections/home/section-heading";

export function RelatedProperties({ properties }: { properties: Property[] }) {
  if (properties.length === 0) return null;
  return (
    <section className="section-container py-20">
      <SectionHeading eyebrow="You May Also Like" title="Similar properties" />
      <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {properties.map((p, i) => (
          <PropertyCard key={p.id} property={p} index={i} />
        ))}
      </div>
    </section>
  );
}
