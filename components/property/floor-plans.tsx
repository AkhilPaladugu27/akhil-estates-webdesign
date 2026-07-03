"use client";

import Image from "next/image";
import { BedDouble, Bath, Maximize } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { FloorPlan } from "@/types";

export function FloorPlans({ floorPlans }: { floorPlans: FloorPlan[] }) {
  return (
    <Tabs defaultValue={floorPlans[0]?.name}>
      <TabsList>
        {floorPlans.map((fp) => (
          <TabsTrigger key={fp.name} value={fp.name}>
            {fp.name}
          </TabsTrigger>
        ))}
      </TabsList>
      {floorPlans.map((fp) => (
        <TabsContent key={fp.name} value={fp.name} className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-border bg-muted">
            <Image src={fp.image} alt={`${fp.name} floor plan`} fill sizes="50vw" className="object-cover" />
          </div>
          <div className="flex flex-col justify-center gap-4">
            <h4 className="text-xl font-semibold">{fp.name}</h4>
            <div className="flex flex-wrap gap-6 text-sm text-muted-foreground">
              <span className="flex items-center gap-2">
                <Maximize className="size-4" /> {fp.size}
              </span>
              <span className="flex items-center gap-2">
                <BedDouble className="size-4" /> {fp.bedrooms} Bedrooms
              </span>
              <span className="flex items-center gap-2">
                <Bath className="size-4" /> {fp.bathrooms} Bathrooms
              </span>
            </div>
          </div>
        </TabsContent>
      ))}
    </Tabs>
  );
}
