"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Search } from "lucide-react";

import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function PropertySearchBar({ className }: { className?: string }) {
  const router = useRouter();
  const [location, setLocation] = useState("");
  const [type, setType] = useState("any");
  const [status, setStatus] = useState("any");

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams();
    if (location) params.set("q", location);
    if (type !== "any") params.set("type", type);
    if (status !== "any") params.set("status", status);
    router.push(`/listings${params.toString() ? `?${params.toString()}` : ""}`);
  }

  return (
    <form
      onSubmit={handleSearch}
      className={cn(
        "glass flex w-full flex-col gap-3 rounded-2xl border border-white/30 p-3 shadow-2xl md:flex-row md:items-center md:rounded-full md:p-2.5",
        className
      )}
    >
      <div className="relative flex-1 md:pl-4">
        <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground md:hidden" />
        <Input
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          placeholder="Search by city, neighborhood, or address"
          className="border-none bg-transparent pl-9 shadow-none focus-visible:ring-0 md:pl-0"
        />
      </div>

      <div className="hidden h-8 w-px bg-border md:block" />

      <Select value={type} onValueChange={setType}>
        <SelectTrigger className="border-none bg-transparent shadow-none focus:ring-0 md:w-40">
          <SelectValue placeholder="Property Type" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="any">Any Type</SelectItem>
          <SelectItem value="villa">Villa</SelectItem>
          <SelectItem value="penthouse">Penthouse</SelectItem>
          <SelectItem value="apartment">Apartment</SelectItem>
          <SelectItem value="townhouse">Townhouse</SelectItem>
          <SelectItem value="estate">Estate</SelectItem>
        </SelectContent>
      </Select>

      <div className="hidden h-8 w-px bg-border md:block" />

      <Select value={status} onValueChange={setStatus}>
        <SelectTrigger className="border-none bg-transparent shadow-none focus:ring-0 md:w-36">
          <SelectValue placeholder="Status" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="any">Buy or Rent</SelectItem>
          <SelectItem value="for-sale">For Sale</SelectItem>
          <SelectItem value="for-rent">For Rent</SelectItem>
        </SelectContent>
      </Select>

      <Button type="submit" size="lg" className="gap-2 md:px-8">
        <Search className="size-4" /> Search
      </Button>
    </form>
  );
}
