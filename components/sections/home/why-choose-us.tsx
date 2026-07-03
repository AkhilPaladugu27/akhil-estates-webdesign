import { ShieldCheck, TrendingUp, Users, Sparkles } from "lucide-react";

import { SectionHeading } from "@/components/sections/home/section-heading";
import { StaggerContainer, StaggerItem } from "@/components/motion/stagger";

const features = [
  {
    icon: ShieldCheck,
    title: "Vetted, Verified Listings",
    description: "Every property is personally inspected and verified by our advisors before it reaches you.",
  },
  {
    icon: TrendingUp,
    title: "Market-Leading Insight",
    description: "Proprietary data and 18 years of market history inform every pricing and negotiation strategy.",
  },
  {
    icon: Users,
    title: "Dedicated Advisors",
    description: "A single point of contact from first tour to final signature — no call centers, ever.",
  },
  {
    icon: Sparkles,
    title: "White-Glove Experience",
    description: "From private showings to concierge relocation support, every detail is handled with care.",
  },
];

export function WhyChooseUs() {
  return (
    <section className="bg-brand-gray py-24 lg:py-32 dark:bg-muted">
      <div className="section-container">
        <SectionHeading
          eyebrow="Why AKHIL Estates"
          title="Real estate, elevated."
          description="We combine boutique-level attention with institutional-grade market intelligence."
          align="center"
          className="mx-auto"
        />

        <StaggerContainer className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f) => (
            <StaggerItem key={f.title}>
              <div className="group h-full rounded-2xl border border-border bg-card p-8 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
                <div className="flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <f.icon className="size-6" />
                </div>
                <h3 className="mt-5 text-lg font-semibold">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.description}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
