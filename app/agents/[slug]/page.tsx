import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Mail, Phone, Star } from "lucide-react";

import { agents, getAgentBySlug } from "@/data/agents";
import { properties } from "@/data/properties";
import { PropertyCard } from "@/components/property/property-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { InstagramIcon, LinkedinIcon, TwitterIcon } from "@/components/icons/social-icons";

const socialIcons = { instagram: InstagramIcon, linkedin: LinkedinIcon, twitter: TwitterIcon } as const;

export function generateStaticParams() {
  return agents.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const agent = getAgentBySlug(slug);
  if (!agent) return {};
  return { title: agent.name, description: agent.bio };
}

export default async function AgentDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const agent = getAgentBySlug(slug);
  if (!agent) notFound();

  const listings = properties.filter((p) => p.agentId === agent.id);

  return (
    <div className="pt-32 pb-24">
      <div className="section-container grid grid-cols-1 gap-12 pb-16 lg:grid-cols-[320px_1fr]">
        <div>
          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl">
            <Image src={agent.photo} alt={agent.name} fill sizes="320px" className="object-cover" />
          </div>
          <div className="mt-6 flex flex-col gap-2.5">
            <Button asChild className="gap-2">
              <a href={`tel:${agent.phone.replace(/[^\d+]/g, "")}`}>
                <Phone className="size-4" /> {agent.phone}
              </a>
            </Button>
            <Button variant="outline" asChild className="gap-2">
              <a href={`mailto:${agent.email}`}>
                <Mail className="size-4" /> {agent.email}
              </a>
            </Button>
          </div>
          <div className="mt-4 flex gap-2">
            {Object.entries(agent.social).map(([key, href]) => {
              const Icon = socialIcons[key as keyof typeof socialIcons];
              if (!Icon || !href) return null;
              return (
                <a key={key} href={href} aria-label={key} className="flex size-10 items-center justify-center rounded-full border border-border transition-colors hover:bg-accent">
                  <Icon className="size-4" />
                </a>
              );
            })}
          </div>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.15em] text-primary">{agent.title}</p>
          <h1 className="mt-2 text-4xl font-semibold tracking-tight">{agent.name}</h1>
          <div className="mt-4 flex items-center gap-5 text-sm text-muted-foreground">
            <span className="flex items-center gap-1 text-amber-500">
              <Star className="size-4 fill-current" /> {agent.rating} rating
            </span>
            <span>{agent.deals} deals closed</span>
          </div>
          <p className="mt-6 max-w-2xl leading-relaxed text-muted-foreground">{agent.bio}</p>

          <div className="mt-6 flex flex-wrap gap-2">
            {agent.specialties.map((s) => (
              <Badge key={s}>{s}</Badge>
            ))}
          </div>

          {listings.length > 0 && (
            <div className="mt-14">
              <h2 className="mb-6 text-2xl font-semibold tracking-tight">Listings by {agent.name.split(" ")[0]}</h2>
              <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
                {listings.map((p, i) => (
                  <PropertyCard key={p.id} property={p} index={i} />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
