"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Heart, Menu } from "lucide-react";

import { mainNav } from "@/data/nav";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { useWishlist } from "@/components/providers/wishlist-provider";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const { ids } = useWishlist();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setMobileOpen(false), [pathname]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled ? "py-3" : "py-5"
      )}
      onMouseLeave={() => setOpenMenu(null)}
    >
      <div
        className={cn(
          "section-container flex items-center justify-between rounded-full px-5 py-2.5 transition-all duration-500",
          scrolled ? "glass border border-border shadow-[0_8px_30px_-12px_rgba(0,0,0,0.15)]" : "border border-transparent"
        )}
      >
        <Link href="/" className="flex items-center gap-2.5 shrink-0">
          <span className="flex size-9 items-center justify-center rounded-full bg-brand-blue text-sm font-bold text-white">
            A
          </span>
          <span className="text-lg font-semibold tracking-tight">
            AKHIL <span className="font-light text-muted-foreground">Estates</span>
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-1">
          {mainNav.map((item) => (
            <div key={item.label} className="relative" onMouseEnter={() => setOpenMenu(item.megaMenu ? item.label : null)}>
              <Link
                href={item.href}
                className={cn(
                  "flex items-center gap-1 rounded-full px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground",
                  pathname === item.href && "text-primary"
                )}
              >
                {item.label}
                {item.megaMenu && <ChevronDown className="size-3.5 opacity-60" />}
              </Link>
            </div>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-1.5">
          <Button variant="ghost" size="icon" asChild aria-label="Wishlist">
            <Link href="/listings?wishlist=1" className="relative">
              <Heart className="size-[18px]" />
              {ids.length > 0 && (
                <span className="absolute -top-0.5 -right-0.5 flex size-4 items-center justify-center rounded-full bg-brand-blue text-[10px] font-semibold text-white">
                  {ids.length}
                </span>
              )}
            </Link>
          </Button>
          <ThemeToggle />
          <Button asChild className="ml-1">
            <Link href="/contact">Book a Consultation</Link>
          </Button>
        </div>

        <div className="flex items-center gap-1 lg:hidden">
          <ThemeToggle />
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" aria-label="Open menu">
                <Menu className="size-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-full sm:max-w-sm">
              <SheetHeader>
                <SheetTitle>Menu</SheetTitle>
              </SheetHeader>
              <div className="flex flex-col gap-1 px-6">
                {mainNav.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    className="rounded-xl px-3 py-3 text-base font-medium hover:bg-accent"
                  >
                    {item.label}
                  </Link>
                ))}
                <Button asChild className="mt-4">
                  <Link href="/contact">Book a Consultation</Link>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>

      <AnimatePresence>
        {openMenu &&
          mainNav
            .filter((item) => item.label === openMenu && item.megaMenu)
            .map((item) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="section-container mt-3 hidden lg:block"
              >
                <div className="glass grid grid-cols-4 gap-8 rounded-3xl border border-border p-8 shadow-2xl">
                  {item.megaMenu!.columns.map((col) => (
                    <div key={col.heading}>
                      <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                        {col.heading}
                      </p>
                      <ul className="flex flex-col gap-2">
                        {col.links.map((link) => (
                          <li key={link.label}>
                            <Link
                              href={link.href}
                              className="text-sm text-foreground/80 transition-colors hover:text-primary"
                            >
                              {link.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                  <Link href={item.megaMenu!.feature.href} className="group relative overflow-hidden rounded-2xl">
                    <Image
                      src={item.megaMenu!.feature.image}
                      alt={item.megaMenu!.feature.title}
                      width={400}
                      height={260}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                    <div className="absolute bottom-0 p-4 text-white">
                      <p className="text-sm font-semibold">{item.megaMenu!.feature.title}</p>
                      <p className="text-xs text-white/80">{item.megaMenu!.feature.subtitle}</p>
                    </div>
                  </Link>
                </div>
              </motion.div>
            ))}
      </AnimatePresence>
    </header>
  );
}
