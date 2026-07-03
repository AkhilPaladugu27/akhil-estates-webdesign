"use client";

import { useState } from "react";
import Link from "next/link";
import { MapPin } from "lucide-react";
import type { Property } from "@/types";
import { cn, formatPrice } from "@/lib/utils";

export function MapPreview({ properties }: { properties: Property[] }) {
  const [active, setActive] = useState<string | null>(null);

  const lats = properties.map((p) => p.lat);
  const lngs = properties.map((p) => p.lng);
  const minLat = Math.min(...lats, 25);
  const maxLat = Math.max(...lats, 48);
  const minLng = Math.min(...lngs, -122);
  const maxLng = Math.max(...lngs, -70);

  function position(p: Property) {
    const x = ((p.lng - minLng) / (maxLng - minLng || 1)) * 100;
    const y = 100 - ((p.lat - minLat) / (maxLat - minLat || 1)) * 100;
    return { left: `${Math.min(96, Math.max(4, x))}%`, top: `${Math.min(92, Math.max(8, y))}%` };
  }

  return (
    <div className="relative h-[480px] w-full overflow-hidden rounded-2xl border border-border bg-[radial-gradient(circle_at_20%_20%,rgba(30,94,255,0.08),transparent_35%),radial-gradient(circle_at_80%_60%,rgba(122,92,62,0.08),transparent_40%)] bg-brand-gray dark:bg-muted">
      <svg className="absolute inset-0 h-full w-full opacity-40" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="1" className="text-border" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
      </svg>

      {properties.map((p) => {
        const pos = position(p);
        const isActive = active === p.id;
        return (
          <button
            key={p.id}
            style={pos}
            onMouseEnter={() => setActive(p.id)}
            onMouseLeave={() => setActive(null)}
            className={cn(
              "absolute -translate-x-1/2 -translate-y-full transition-all duration-200",
              isActive ? "z-20 scale-110" : "z-10"
            )}
          >
            <div
              className={cn(
                "flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-semibold shadow-lg transition-colors",
                isActive ? "bg-brand-blue text-white" : "bg-white text-brand-dark"
              )}
            >
              <MapPin className="size-3.5" />
              {formatPrice(p.price)}
            </div>
            {isActive && (
              <Link
                href={`/listings/${p.slug}`}
                className="absolute left-1/2 top-full mt-2 w-56 -translate-x-1/2 overflow-hidden rounded-xl border border-border bg-card text-left shadow-2xl"
              >
                <div className="p-3">
                  <p className="text-sm font-semibold">{p.title}</p>
                  <p className="text-xs text-muted-foreground">{p.location}</p>
                </div>
              </Link>
            )}
          </button>
        );
      })}

      <div className="absolute bottom-4 left-4 rounded-full bg-card/90 px-3 py-1.5 text-xs text-muted-foreground shadow backdrop-blur">
        {properties.length} properties shown on map
      </div>
    </div>
  );
}
