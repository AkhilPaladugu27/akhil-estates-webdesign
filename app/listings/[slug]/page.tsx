import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BedDouble, Bath, Ruler, MapPin, Calendar } from "lucide-react";

import { properties, getPropertyBySlug, getRelatedProperties } from "@/data/properties";
import { getAgentById } from "@/data/agents";
import { formatPrice } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Gallery } from "@/components/property/gallery";
import { WishlistButton } from "@/components/property/wishlist-button";
import { Amenities } from "@/components/property/amenities";
import { FloorPlans } from "@/components/property/floor-plans";
import { MortgageCalculator } from "@/components/property/mortgage-calculator";
import { AgentContactCard } from "@/components/property/agent-contact-card";
import { InquiryForm } from "@/components/property/inquiry-form";
import { PropertyLocationMap } from "@/components/property/property-location-map";
import { RelatedProperties } from "@/components/property/related-properties";
import { Reveal } from "@/components/motion/reveal";

const statusLabel = { "for-sale": "For Sale", "for-rent": "For Rent", sold: "Sold" } as const;

export function generateStaticParams() {
  return properties.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const property = getPropertyBySlug(slug);
  if (!property) return {};
  return {
    title: property.title,
    description: property.description,
    openGraph: { images: [{ url: property.images[0].src }] },
  };
}

export default async function PropertyDetailsPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const property = getPropertyBySlug(slug);
  if (!property) notFound();

  const agent = getAgentById(property.agentId);
  const related = getRelatedProperties(property);

  return (
    <div className="pt-28">
      <div className="section-container">
        <Reveal variant="fade" duration={0.5}>
          <Gallery images={property.images} title={property.title} />
        </Reveal>

        <div className="mt-8 grid grid-cols-1 gap-12 lg:grid-cols-[1fr_380px]">
          <div>
            <div className="flex flex-col gap-4 border-b border-border pb-8 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <div className="mb-3 flex items-center gap-2">
                  <Badge variant={property.status === "sold" ? "outline" : "default"}>{statusLabel[property.status]}</Badge>
                  <Badge variant="outline" className="capitalize">{property.type}</Badge>
                </div>
                <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">{property.title}</h1>
                <p className="mt-2 flex items-center gap-1.5 text-muted-foreground">
                  <MapPin className="size-4" /> {property.address}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <p className="text-3xl font-semibold text-primary">
                  {formatPrice(property.price)}
                  {property.rentPeriod && <span className="text-base font-normal text-muted-foreground">/{property.rentPeriod}</span>}
                </p>
                <WishlistButton id={property.id} className="static bg-muted shadow-none" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 border-b border-border py-8 sm:grid-cols-4">
              <Stat icon={BedDouble} label="Bedrooms" value={property.beds} />
              <Stat icon={Bath} label="Bathrooms" value={property.baths} />
              <Stat icon={Ruler} label="Area" value={`${property.area.toLocaleString()} sqft`} />
              <Stat icon={Calendar} label="Year Built" value={property.yearBuilt} />
            </div>

            <section className="py-10">
              <h2 className="text-2xl font-semibold tracking-tight">About this property</h2>
              <p className="mt-4 leading-relaxed text-muted-foreground">{property.description}</p>
            </section>

            <section className="border-t border-border py-10">
              <h2 className="mb-6 text-2xl font-semibold tracking-tight">Amenities</h2>
              <Amenities amenities={property.amenities} />
            </section>

            <section className="border-t border-border py-10">
              <h2 className="mb-6 text-2xl font-semibold tracking-tight">Floor Plans</h2>
              <FloorPlans floorPlans={property.floorPlans} />
            </section>

            <section className="border-t border-border py-10">
              <h2 className="mb-6 text-2xl font-semibold tracking-tight">Location</h2>
              <PropertyLocationMap address={property.address} />
            </section>

            <section className="border-t border-border py-10">
              <h2 className="mb-6 text-2xl font-semibold tracking-tight">Mortgage Calculator</h2>
              <MortgageCalculator price={property.price} />
            </section>
          </div>

          <aside className="flex flex-col gap-6 lg:pt-2">
            <div className="lg:sticky lg:top-28 flex flex-col gap-6">
              {agent && <AgentContactCard agent={agent} />}
              <InquiryForm propertyTitle={property.title} />
            </div>
          </aside>
        </div>
      </div>

      <RelatedProperties properties={related} />
    </div>
  );
}

function Stat({ icon: Icon, label, value }: { icon: typeof BedDouble; label: string; value: string | number }) {
  return (
    <div className="flex items-center gap-3">
      <div className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
        <Icon className="size-5" />
      </div>
      <div>
        <p className="font-semibold">{value}</p>
        <p className="text-xs text-muted-foreground">{label}</p>
      </div>
    </div>
  );
}
