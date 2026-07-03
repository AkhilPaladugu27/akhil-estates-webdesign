import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Star } from "lucide-react";

import { agents } from "@/data/agents";
import { SectionHeading } from "@/components/sections/home/section-heading";
import { StaggerContainer, StaggerItem } from "@/components/motion/stagger";
import { Button } from "@/components/ui/button";

export function AgentsPreview() {
  return (
    <section className="section-container py-24 lg:py-32">
      <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
        <SectionHeading
          eyebrow="Our Advisors"
          title="Advisors who define the market."
          description="Meet the team behind AKHIL Estates' most significant transactions — each a specialist in their region."
        />
        <Button variant="outline" asChild className="gap-2">
          <Link href="/agents">
            Meet the Team <ArrowUpRight className="size-4" />
          </Link>
        </Button>
      </div>

      <StaggerContainer className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {agents.map((agent) => (
          <StaggerItem key={agent.id}>
            <Link
              href={`/agents/${agent.slug}`}
              className="group block overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
            >
              <div className="relative aspect-[4/5] overflow-hidden">
                <Image
                  src={agent.photo}
                  alt={agent.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 300px"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
              </div>
              <div className="p-5">
                <h3 className="font-semibold">{agent.name}</h3>
                <p className="text-sm text-muted-foreground">{agent.title}</p>
                <div className="mt-3 flex items-center justify-between text-sm">
                  <span className="flex items-center gap-1 text-amber-500">
                    <Star className="size-3.5 fill-current" /> {agent.rating}
                  </span>
                  <span className="text-muted-foreground">{agent.deals} deals</span>
                </div>
              </div>
            </Link>
          </StaggerItem>
        ))}
      </StaggerContainer>
    </section>
  );
}
