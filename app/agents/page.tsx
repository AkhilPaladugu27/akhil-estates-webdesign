import type { Metadata } from "next";

import { agents } from "@/data/agents";
import { AgentCard } from "@/components/agents/agent-card";
import { StaggerContainer, StaggerItem } from "@/components/motion/stagger";

export const metadata: Metadata = {
  title: "Our Agents",
  description: "Meet the advisors behind AKHIL Estates' most significant luxury real estate transactions.",
};

export default function AgentsPage() {
  return (
    <div className="pt-32 pb-24">
      <div className="section-container pb-12">
        <p className="text-sm font-semibold uppercase tracking-[0.15em] text-primary">Our Team</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">Advisors who define the market</h1>
        <p className="mt-4 max-w-2xl text-muted-foreground">
          Every AKHIL Estates advisor brings deep local expertise, a design-forward eye, and an unwavering commitment
          to client care.
        </p>
      </div>

      <div className="section-container">
        <StaggerContainer className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {agents.map((agent) => (
            <StaggerItem key={agent.id}>
              <AgentCard agent={agent} />
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </div>
  );
}
