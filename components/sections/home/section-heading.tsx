import { cn } from "@/lib/utils";
import { Reveal } from "@/components/motion/reveal";

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div className={cn("max-w-2xl", align === "center" && "mx-auto text-center", className)}>
      <Reveal variant="fade-up">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.15em] text-primary">{eyebrow}</p>
      </Reveal>
      <Reveal variant="fade-up" delay={0.08}>
        <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">{title}</h2>
      </Reveal>
      {description && (
        <Reveal variant="fade-up" delay={0.16}>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">{description}</p>
        </Reveal>
      )}
    </div>
  );
}
