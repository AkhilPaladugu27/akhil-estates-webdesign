import { timeline } from "@/data/team";
import { SectionHeading } from "@/components/sections/home/section-heading";
import { Reveal } from "@/components/motion/reveal";

export function Timeline() {
  return (
    <section className="section-container py-24 lg:py-32">
      <SectionHeading eyebrow="Our Journey" title="Nearly two decades of growth" align="center" className="mx-auto" />

      <div className="relative mx-auto mt-16 max-w-2xl">
        <div className="absolute left-[7px] top-2 bottom-2 w-px bg-border" />
        <div className="flex flex-col gap-10">
          {timeline.map((item, i) => (
            <Reveal key={item.year} variant="fade-up" delay={i * 0.05}>
              <div className="relative pl-10">
                <span className="absolute left-0 top-1.5 size-4 rounded-full border-4 border-primary bg-background" />
                <p className="text-sm font-semibold text-primary">{item.year}</p>
                <h3 className="mt-1 text-lg font-semibold">{item.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{item.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
