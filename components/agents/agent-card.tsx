import Image from "next/image";
import Link from "next/link";
import { Mail, Phone, Star } from "lucide-react";

import type { Agent } from "@/types";
import { Badge } from "@/components/ui/badge";
import { InstagramIcon, LinkedinIcon, TwitterIcon } from "@/components/icons/social-icons";

const socialIcons = { instagram: InstagramIcon, linkedin: LinkedinIcon, twitter: TwitterIcon } as const;

export function AgentCard({ agent }: { agent: Agent }) {
  return (
    <div className="group overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
      <Link href={`/agents/${agent.slug}`} className="relative block aspect-[4/5] overflow-hidden">
        <Image
          src={agent.photo}
          alt={agent.name}
          fill
          sizes="(max-width: 768px) 100vw, 320px"
          className="object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        <div className="absolute bottom-4 left-4 right-4 flex flex-wrap gap-1.5">
          {agent.specialties.slice(0, 2).map((s) => (
            <Badge key={s} variant="white">{s}</Badge>
          ))}
        </div>
      </Link>

      <div className="p-6">
        <Link href={`/agents/${agent.slug}`}>
          <h3 className="text-lg font-semibold hover:text-primary">{agent.name}</h3>
        </Link>
        <p className="text-sm text-muted-foreground">{agent.title}</p>

        <div className="mt-3 flex items-center gap-4 text-sm">
          <span className="flex items-center gap-1 text-amber-500">
            <Star className="size-3.5 fill-current" /> {agent.rating}
          </span>
          <span className="text-muted-foreground">{agent.deals} deals closed</span>
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-border pt-4">
          <div className="flex gap-1.5">
            <a href={`tel:${agent.phone.replace(/[^\d+]/g, "")}`} className="flex size-9 items-center justify-center rounded-full bg-muted transition-colors hover:bg-primary hover:text-primary-foreground" aria-label={`Call ${agent.name}`}>
              <Phone className="size-4" />
            </a>
            <a href={`mailto:${agent.email}`} className="flex size-9 items-center justify-center rounded-full bg-muted transition-colors hover:bg-primary hover:text-primary-foreground" aria-label={`Email ${agent.name}`}>
              <Mail className="size-4" />
            </a>
          </div>
          <div className="flex gap-1.5">
            {Object.entries(agent.social).map(([key, href]) => {
              const Icon = socialIcons[key as keyof typeof socialIcons];
              if (!Icon || !href) return null;
              return (
                <a key={key} href={href} className="flex size-9 items-center justify-center rounded-full bg-muted transition-colors hover:bg-primary hover:text-primary-foreground" aria-label={key}>
                  <Icon className="size-4" />
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
