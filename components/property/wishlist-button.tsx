"use client";

import { Heart } from "lucide-react";
import { cn } from "@/lib/utils";
import { useWishlist } from "@/components/providers/wishlist-provider";

export function WishlistButton({ id, className }: { id: string; className?: string }) {
  const { has, toggle } = useWishlist();
  const active = has(id);

  return (
    <button
      type="button"
      aria-label={active ? "Remove from wishlist" : "Add to wishlist"}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggle(id);
      }}
      className={cn(
        "flex size-10 items-center justify-center rounded-full bg-white/90 shadow-md backdrop-blur transition-transform hover:scale-105",
        className
      )}
    >
      <Heart className={cn("size-[18px] text-brand-dark transition-colors", active && "fill-brand-blue text-brand-blue")} />
    </button>
  );
}
