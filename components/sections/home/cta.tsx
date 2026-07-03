import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/motion/reveal";

export function CTA() {
  return (
    <section className="section-container pb-24 lg:pb-32">
      <Reveal variant="scale-in">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-blue via-brand-blue to-brand-blue-dark px-8 py-16 text-center sm:px-16 sm:py-24">
          <div className="pointer-events-none absolute -top-24 -right-24 size-96 rounded-full bg-white/10 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -left-24 size-96 rounded-full bg-brand-brown/30 blur-3xl" />
          <div className="relative mx-auto max-w-2xl">
            <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Ready to find your extraordinary home?
            </h2>
            <p className="mt-5 text-lg text-white/80">
              Speak with a dedicated advisor today and discover properties matched to your vision.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Button size="lg" variant="white" asChild className="gap-2">
                <Link href="/contact">
                  Book a Consultation <ArrowUpRight className="size-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild className="border-white/30 text-white hover:bg-white/10 hover:text-white">
                <Link href="/listings">Browse Listings</Link>
              </Button>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
