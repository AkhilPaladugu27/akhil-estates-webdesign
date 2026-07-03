import { companyStats } from "@/data/team";
import { Counter } from "@/components/motion/counter";
import { StaggerContainer, StaggerItem } from "@/components/motion/stagger";

export function Stats() {
  return (
    <section className="bg-brand-dark py-20 text-white">
      <div className="section-container">
        <StaggerContainer className="grid grid-cols-2 gap-8 lg:grid-cols-4">
          {companyStats.map((s) => (
            <StaggerItem key={s.label} className="text-center">
              <div className="text-4xl font-semibold sm:text-5xl">
                <Counter value={s.value} prefix={s.prefix} suffix={s.suffix} decimals={s.value % 1 !== 0 ? 1 : 0} />
              </div>
              <p className="mt-2 text-sm text-white/60">{s.label}</p>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
