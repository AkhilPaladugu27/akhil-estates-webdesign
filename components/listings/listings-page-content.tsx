"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { LayoutGrid, List, Map as MapIcon, SlidersHorizontal, Heart } from "lucide-react";

import { properties as allProperties } from "@/data/properties";
import type { Property, PropertyStatus, PropertyType } from "@/types";
import { PropertyCard } from "@/components/property/property-card";
import { FiltersSidebar, MAX_PRICE, type ListingFilters } from "@/components/listings/filters-sidebar";
import { MapPreview } from "@/components/listings/map-preview";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { useWishlist } from "@/components/providers/wishlist-provider";
import { cn } from "@/lib/utils";

type SortKey = "featured" | "price-asc" | "price-desc" | "beds" | "area";

export function ListingsPageContent() {
  const searchParams = useSearchParams();
  const { ids, has } = useWishlist();

  const [filters, setFilters] = useState<ListingFilters>(() => ({
    q: searchParams.get("q") ?? "",
    types: searchParams.get("type") ? [searchParams.get("type") as PropertyType] : [],
    statuses: searchParams.get("status") ? [searchParams.get("status") as PropertyStatus] : [],
    minPrice: 0,
    maxPrice: MAX_PRICE,
    minBeds: 0,
  }));
  const [sort, setSort] = useState<SortKey>("featured");
  const [view, setView] = useState<"grid" | "list" | "map">("grid");
  const [wishlistOnly, setWishlistOnly] = useState(searchParams.get("wishlist") === "1");

  const filtered = useMemo(() => {
    let list: Property[] = allProperties.filter((p) => {
      if (wishlistOnly && !has(p.id)) return false;
      if (filters.q && !`${p.title} ${p.location} ${p.address}`.toLowerCase().includes(filters.q.toLowerCase())) return false;
      if (filters.types.length && !filters.types.includes(p.type)) return false;
      if (filters.statuses.length && !filters.statuses.includes(p.status)) return false;
      if (p.price < filters.minPrice || p.price > filters.maxPrice) return false;
      if (p.beds < filters.minBeds) return false;
      return true;
    });

    switch (sort) {
      case "price-asc":
        list = [...list].sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        list = [...list].sort((a, b) => b.price - a.price);
        break;
      case "beds":
        list = [...list].sort((a, b) => b.beds - a.beds);
        break;
      case "area":
        list = [...list].sort((a, b) => b.area - a.area);
        break;
      default:
        list = [...list].sort((a, b) => Number(b.featured) - Number(a.featured));
    }
    return list;
  }, [filters, sort, wishlistOnly, has]);

  function resetFilters() {
    setFilters({ q: "", types: [], statuses: [], minPrice: 0, maxPrice: MAX_PRICE, minBeds: 0 });
    setWishlistOnly(false);
  }

  return (
    <div className="section-container grid grid-cols-1 gap-10 py-10 lg:grid-cols-[280px_1fr]">
      <aside className="hidden lg:block">
        <div className="sticky top-28 rounded-2xl border border-border bg-card p-6 shadow-sm">
          <FiltersSidebar filters={filters} onChange={setFilters} onReset={resetFilters} />
        </div>
      </aside>

      <div>
        <div className="flex flex-col gap-4 border-b border-border pb-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm text-muted-foreground">
              <span className="font-semibold text-foreground">{filtered.length}</span> properties found
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Button
              variant={wishlistOnly ? "default" : "outline"}
              size="sm"
              className="gap-1.5"
              onClick={() => setWishlistOnly((v) => !v)}
            >
              <Heart className="size-3.5" /> Wishlist {ids.length > 0 && `(${ids.length})`}
            </Button>

            <Select value={sort} onValueChange={(v) => setSort(v as SortKey)}>
              <SelectTrigger className="w-44">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="featured">Featured</SelectItem>
                <SelectItem value="price-asc">Price: Low to High</SelectItem>
                <SelectItem value="price-desc">Price: High to Low</SelectItem>
                <SelectItem value="beds">Most Bedrooms</SelectItem>
                <SelectItem value="area">Largest Area</SelectItem>
              </SelectContent>
            </Select>

            <div className="flex items-center rounded-full border border-border p-1">
              {(["grid", "list", "map"] as const).map((v) => (
                <button
                  key={v}
                  onClick={() => setView(v)}
                  aria-label={`${v} view`}
                  className={cn(
                    "flex size-9 items-center justify-center rounded-full transition-colors",
                    view === v ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-accent"
                  )}
                >
                  {v === "grid" && <LayoutGrid className="size-4" />}
                  {v === "list" && <List className="size-4" />}
                  {v === "map" && <MapIcon className="size-4" />}
                </button>
              ))}
            </div>

            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" size="icon" className="lg:hidden" aria-label="Open filters">
                  <SlidersHorizontal className="size-4" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-full overflow-y-auto sm:max-w-sm">
                <SheetHeader>
                  <SheetTitle>Filters</SheetTitle>
                </SheetHeader>
                <div className="px-6 pb-8">
                  <FiltersSidebar filters={filters} onChange={setFilters} onReset={resetFilters} />
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>

        {view === "map" ? (
          <div className="mt-8 space-y-8">
            <MapPreview properties={filtered} />
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              {filtered.map((p, i) => (
                <PropertyCard key={p.id} property={p} index={i} />
              ))}
            </div>
          </div>
        ) : filtered.length === 0 ? (
          <div className="mt-16 flex flex-col items-center gap-3 text-center">
            <p className="text-lg font-semibold">No properties match your filters</p>
            <p className="text-sm text-muted-foreground">Try adjusting your search or resetting the filters.</p>
            <Button variant="outline" onClick={resetFilters} className="mt-2">
              Reset Filters
            </Button>
          </div>
        ) : (
          <div className={cn("mt-8 grid gap-8", view === "grid" ? "grid-cols-1 sm:grid-cols-2 xl:grid-cols-3" : "grid-cols-1")}>
            {filtered.map((p, i) => (
              <PropertyCard key={p.id} property={p} variant={view === "list" ? "list" : "grid"} index={i} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
