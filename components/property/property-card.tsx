"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { BedDouble, Bath, Ruler, MapPin } from "lucide-react";

import type { Property } from "@/types";
import { cn, formatPrice } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { WishlistButton } from "@/components/property/wishlist-button";

const statusLabel: Record<Property["status"], string> = {
  "for-sale": "For Sale",
  "for-rent": "For Rent",
  sold: "Sold",
};

function PriceTag({ property }: { property: Property }) {
  return (
    <>
      {formatPrice(property.price)}
      {property.rentPeriod && <span className="text-sm font-normal text-muted-foreground">/{property.rentPeriod}</span>}
    </>
  );
}

export function PropertyCard({
  property,
  variant = "grid",
  index = 0,
}: {
  property: Property;
  variant?: "grid" | "list";
  index?: number;
}) {
  const isList = variant === "list";

  return (
    <motion.div
      whileHover={{ y: -8 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className={cn(
        "group relative overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-shadow hover:shadow-xl",
        isList && "sm:flex sm:items-stretch"
      )}
    >
      <Link
        href={`/listings/${property.slug}`}
        className={cn("relative block aspect-[4/3] overflow-hidden", isList && "sm:aspect-auto sm:w-80 sm:shrink-0")}
      >
        <Image
          src={property.images[0].src}
          alt={property.images[0].alt}
          fill
          sizes="(max-width: 768px) 100vw, 400px"
          className="object-cover transition-transform duration-700 group-hover:scale-110"
          priority={index < 3}
        />
        <div className="absolute inset-x-0 top-0 flex items-start justify-between p-4">
          <Badge variant={property.status === "sold" ? "outline" : "white"}>{statusLabel[property.status]}</Badge>
          <WishlistButton id={property.id} />
        </div>
      </Link>

      <div className={cn("flex flex-1 flex-col p-6", isList && "sm:py-5")}>
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xl font-semibold text-primary">
              <PriceTag property={property} />
            </p>
            <Link href={`/listings/${property.slug}`}>
              <h3 className="mt-1 text-lg font-semibold tracking-tight transition-colors group-hover:text-primary">
                {property.title}
              </h3>
            </Link>
            <p className="mt-1 flex items-center gap-1 text-sm text-muted-foreground">
              <MapPin className="size-3.5" /> {property.location}
            </p>
          </div>
        </div>

        <div className="mt-5 flex items-center gap-5 border-t border-border pt-4 text-sm text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <BedDouble className="size-4" /> {property.beds} Beds
          </span>
          <span className="flex items-center gap-1.5">
            <Bath className="size-4" /> {property.baths} Baths
          </span>
          <span className="flex items-center gap-1.5">
            <Ruler className="size-4" /> {property.area.toLocaleString()} sqft
          </span>
        </div>
      </div>
    </motion.div>
  );
}
