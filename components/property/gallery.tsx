"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";

import type { PropertyImage } from "@/types";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

export function Gallery({ images, title }: { images: PropertyImage[]; title: string }) {
  const [open, setOpen] = useState(false);
  const [startIndex, setStartIndex] = useState(0);
  const [emblaRef, emblaApi] = useEmblaCarousel({ startIndex, loop: true });
  const [selected, setSelected] = useState(0);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelected(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    emblaApi.scrollTo(startIndex, true);
    onSelect();
    emblaApi.on("select", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi, onSelect, startIndex]);

  useEffect(() => {
    if (!open) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "ArrowLeft") emblaApi?.scrollPrev();
      if (e.key === "ArrowRight") emblaApi?.scrollNext();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, emblaApi]);

  function openAt(i: number) {
    setStartIndex(i);
    setOpen(true);
  }

  return (
    <>
      <div className="relative grid h-[320px] grid-cols-2 grid-rows-2 gap-2 overflow-hidden rounded-2xl sm:h-[420px] md:h-[560px] md:grid-cols-4 md:gap-3">
        <button className="relative col-span-2 row-span-2 overflow-hidden" onClick={() => openAt(0)}>
          <Image src={images[0].src} alt={images[0].alt} fill sizes="50vw" className="object-cover transition-transform duration-500 hover:scale-105" priority />
        </button>
        {images.slice(1, 5).map((img, i) => (
          <button
            key={img.src + i}
            className={cn("relative col-span-1 row-span-1 overflow-hidden", i >= 2 && "hidden md:block")}
            onClick={() => openAt(i + 1)}
          >
            <Image src={img.src} alt={img.alt} fill sizes="25vw" className="object-cover transition-transform duration-500 hover:scale-105" />
          </button>
        ))}
        <button
          onClick={() => openAt(0)}
          className="absolute bottom-6 right-6 flex items-center gap-2 rounded-full bg-white/95 px-4 py-2 text-sm font-medium shadow-lg backdrop-blur transition-transform hover:scale-105"
        >
          <Expand className="size-4" /> View all {images.length} photos
        </button>
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent showClose={false} className="max-w-6xl border-none bg-transparent p-0 shadow-none">
          <button
            onClick={() => setOpen(false)}
            className="absolute -top-12 right-0 flex size-10 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
          >
            <X className="size-5" />
          </button>
          <div className="overflow-hidden rounded-2xl" ref={emblaRef}>
            <div className="flex">
              {images.map((img, i) => (
                <div key={img.src + i} className="relative aspect-[16/10] min-w-0 shrink-0 grow-0 basis-full">
                  <Image src={img.src} alt={img.alt} fill sizes="90vw" className="object-cover" />
                </div>
              ))}
            </div>
          </div>
          <button
            onClick={() => emblaApi?.scrollPrev()}
            className="absolute left-4 top-1/2 flex size-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 shadow-lg hover:scale-105"
          >
            <ChevronLeft className="size-5" />
          </button>
          <button
            onClick={() => emblaApi?.scrollNext()}
            className="absolute right-4 top-1/2 flex size-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 shadow-lg hover:scale-105"
          >
            <ChevronRight className="size-5" />
          </button>
          <div className="mt-4 flex justify-center gap-2">
            {images.map((_, i) => (
              <button
                key={i}
                onClick={() => emblaApi?.scrollTo(i)}
                className={cn("size-2 rounded-full transition-all", selected === i ? "w-6 bg-white" : "bg-white/40")}
                aria-label={`${title} photo ${i + 1}`}
              />
            ))}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
