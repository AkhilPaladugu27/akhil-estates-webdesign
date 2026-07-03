"use client";

import { Search, RotateCcw } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import type { PropertyStatus, PropertyType } from "@/types";

export interface ListingFilters {
  q: string;
  types: PropertyType[];
  statuses: PropertyStatus[];
  minPrice: number;
  maxPrice: number;
  minBeds: number;
}

const ALL_TYPES: { value: PropertyType; label: string }[] = [
  { value: "villa", label: "Villa" },
  { value: "penthouse", label: "Penthouse" },
  { value: "apartment", label: "Apartment" },
  { value: "townhouse", label: "Townhouse" },
  { value: "estate", label: "Estate" },
];

const ALL_STATUSES: { value: PropertyStatus; label: string }[] = [
  { value: "for-sale", label: "For Sale" },
  { value: "for-rent", label: "For Rent" },
  { value: "sold", label: "Recently Sold" },
];

const MAX_PRICE = 12000000;

export function FiltersSidebar({
  filters,
  onChange,
  onReset,
}: {
  filters: ListingFilters;
  onChange: (filters: ListingFilters) => void;
  onReset: () => void;
}) {
  function toggleType(type: PropertyType) {
    const types = filters.types.includes(type) ? filters.types.filter((t) => t !== type) : [...filters.types, type];
    onChange({ ...filters, types });
  }

  function toggleStatus(status: PropertyStatus) {
    const statuses = filters.statuses.includes(status)
      ? filters.statuses.filter((s) => s !== status)
      : [...filters.statuses, status];
    onChange({ ...filters, statuses });
  }

  return (
    <div className="flex flex-col gap-8">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">Filters</h3>
        <Button variant="ghost" size="sm" onClick={onReset} className="gap-1.5 text-muted-foreground">
          <RotateCcw className="size-3.5" /> Reset
        </Button>
      </div>

      <div>
        <Label className="mb-2.5">Location or Keyword</Label>
        <div className="relative">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={filters.q}
            onChange={(e) => onChange({ ...filters, q: e.target.value })}
            placeholder="e.g. Malibu, Aspen..."
            className="pl-10"
          />
        </div>
      </div>

      <Separator />

      <div>
        <Label className="mb-3">Property Type</Label>
        <div className="flex flex-col gap-3">
          {ALL_TYPES.map((t) => (
            <label key={t.value} className="flex cursor-pointer items-center gap-3 text-sm">
              <Checkbox checked={filters.types.includes(t.value)} onCheckedChange={() => toggleType(t.value)} />
              {t.label}
            </label>
          ))}
        </div>
      </div>

      <Separator />

      <div>
        <Label className="mb-3">Status</Label>
        <div className="flex flex-col gap-3">
          {ALL_STATUSES.map((s) => (
            <label key={s.value} className="flex cursor-pointer items-center gap-3 text-sm">
              <Checkbox checked={filters.statuses.includes(s.value)} onCheckedChange={() => toggleStatus(s.value)} />
              {s.label}
            </label>
          ))}
        </div>
      </div>

      <Separator />

      <div>
        <div className="mb-3 flex items-center justify-between">
          <Label>Price Range</Label>
          <span className="text-xs text-muted-foreground">
            ${(filters.minPrice / 1000).toFixed(0)}k – ${filters.maxPrice >= MAX_PRICE ? `${(MAX_PRICE / 1e6).toFixed(0)}M+` : `${(filters.maxPrice / 1000).toFixed(0)}k`}
          </span>
        </div>
        <Slider
          min={0}
          max={MAX_PRICE}
          step={100000}
          value={[filters.minPrice, filters.maxPrice]}
          onValueChange={([min, max]) => onChange({ ...filters, minPrice: min, maxPrice: max })}
        />
      </div>

      <Separator />

      <div>
        <Label className="mb-3">Minimum Bedrooms</Label>
        <div className="flex gap-2">
          {[0, 1, 2, 3, 4, 5].map((n) => (
            <button
              key={n}
              onClick={() => onChange({ ...filters, minBeds: n })}
              className={`flex size-10 items-center justify-center rounded-full border text-sm font-medium transition-colors ${
                filters.minBeds === n
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border hover:border-primary/40"
              }`}
            >
              {n === 0 ? "Any" : `${n}+`}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export { MAX_PRICE };
