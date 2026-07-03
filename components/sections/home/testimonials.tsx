"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";

import { testimonials } from "@/data/testimonials";
import { SectionHeading } from "@/components/sections/home/section-heading";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function Testimonials() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true }, [Autoplay({ delay: 6000, stopOnInteraction: true })]);
  const [selected, setSelected] = useState(0);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelected(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi, onSelect]);

  return (
    <section className="bg-brand-gray py-24 lg:py-32 dark:bg-muted">
      <div className="section-container">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="Client Stories"
            title="Trusted by discerning clients."
            description="Real experiences from the buyers, sellers, and investors we've had the privilege to serve."
          />
          <div className="hidden gap-2 sm:flex">
            <Button variant="outline" size="icon" onClick={() => emblaApi?.scrollPrev()} aria-label="Previous testimonial">
              <ChevronLeft className="size-4" />
            </Button>
            <Button variant="outline" size="icon" onClick={() => emblaApi?.scrollNext()} aria-label="Next testimonial">
              <ChevronRight className="size-4" />
            </Button>
          </div>
        </div>

        <div className="mt-14 overflow-hidden" ref={emblaRef}>
          <div className="flex -ml-6">
            {testimonials.map((t) => (
              <div key={t.id} className="min-w-0 shrink-0 grow-0 basis-full pl-6 sm:basis-1/2 lg:basis-1/3">
                <div className="flex h-full flex-col rounded-2xl border border-border bg-card p-8 shadow-sm">
                  <Quote className="size-8 text-primary/30" />
                  <p className="mt-4 flex-1 text-base leading-relaxed text-foreground/80">&ldquo;{t.quote}&rdquo;</p>
                  <div className="mt-6 flex items-center gap-3 border-t border-border pt-5">
                    <div className="relative size-11 overflow-hidden rounded-full">
                      <Image src={t.photo} alt={t.name} fill sizes="44px" className="object-cover" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold">{t.name}</p>
                      <p className="text-xs text-muted-foreground">{t.role}</p>
                    </div>
                    <div className="ml-auto flex gap-0.5 text-amber-500">
                      {Array.from({ length: t.rating }).map((_, i) => (
                        <Star key={i} className="size-3.5 fill-current" />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-6 flex justify-center gap-2 sm:hidden">
          {testimonials.map((_, i) => (
            <button
              key={i}
              aria-label={`Go to testimonial ${i + 1}`}
              onClick={() => emblaApi?.scrollTo(i)}
              className={cn("size-2 rounded-full transition-all", selected === i ? "w-6 bg-primary" : "bg-border")}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
