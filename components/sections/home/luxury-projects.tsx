import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { properties } from "@/data/properties";
import { SectionHeading } from "@/components/sections/home/section-heading";
import { ImageReveal } from "@/components/motion/image-reveal";
import { Reveal } from "@/components/motion/reveal";
import { formatPrice } from "@/lib/utils";

const projects = [properties[6], properties[2], properties[0]];

export function LuxuryProjects() {
  return (
    <section id="luxury-projects" className="bg-brand-dark py-24 text-white lg:py-32">
      <div className="section-container">
        <SectionHeading
          eyebrow="Luxury Projects"
          title="Landmark developments, built to endure."
          description="Architectural landmarks we've had the privilege to represent — each a benchmark for design and craftsmanship."
          className="[&_p]:text-white/60 [&_h2]:text-white"
        />

        <div className="mt-16 flex flex-col gap-6">
          {projects.map((project, i) => (
            <Reveal key={project.id} variant="fade-up" delay={i * 0.08}>
              <Link
                href={`/listings/${project.slug}`}
                className="group grid grid-cols-1 items-center gap-8 rounded-3xl border border-white/10 p-6 transition-colors hover:bg-white/5 md:grid-cols-[1.1fr_1fr] md:p-8"
              >
                <ImageReveal
                  src={project.images[0].src}
                  alt={project.images[0].alt}
                  width={800}
                  height={560}
                  wrapperClassName="aspect-[4/3] rounded-2xl"
                />
                <div>
                  <p className="text-sm uppercase tracking-wider text-white/50">{project.location}</p>
                  <h3 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">{project.title}</h3>
                  <p className="mt-4 max-w-md text-white/60">{project.description}</p>
                  <div className="mt-6 flex items-center gap-6">
                    <span className="text-xl font-semibold text-white">{formatPrice(project.price)}</span>
                    <span className="inline-flex items-center gap-1 text-sm font-medium text-white/70 transition-colors group-hover:text-white">
                      Explore Project <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                    </span>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
