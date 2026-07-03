import Image from "next/image";
import Link from "next/link";
import { Mail, Phone, Star } from "lucide-react";

import type { Agent } from "@/types";
import { Button } from "@/components/ui/button";

export function AgentContactCard({ agent }: { agent: Agent }) {
  return (
    <div className="rounded-2xl border border-border bg-card p-6">
      <div className="flex items-center gap-4">
        <div className="relative size-16 shrink-0 overflow-hidden rounded-full">
          <Image src={agent.photo} alt={agent.name} fill sizes="64px" className="object-cover" />
        </div>
        <div>
          <Link href={`/agents/${agent.slug}`} className="font-semibold hover:text-primary">
            {agent.name}
          </Link>
          <p className="text-sm text-muted-foreground">{agent.title}</p>
          <span className="mt-1 flex items-center gap-1 text-xs text-amber-500">
            <Star className="size-3 fill-current" /> {agent.rating} · {agent.deals} deals
          </span>
        </div>
      </div>

      <div className="mt-5 flex flex-col gap-2.5">
        <Button variant="outline" asChild className="justify-start gap-2.5">
          <a href={`tel:${agent.phone.replace(/[^\d+]/g, "")}`}>
            <Phone className="size-4" /> {agent.phone}
          </a>
        </Button>
        <Button variant="outline" asChild className="justify-start gap-2.5">
          <a href={`mailto:${agent.email}`}>
            <Mail className="size-4" /> {agent.email}
          </a>
        </Button>
      </div>
    </div>
  );
}
