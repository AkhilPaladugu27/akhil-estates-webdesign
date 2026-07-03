import Image from "next/image";
import { teamMembers } from "@/data/team";
import { SectionHeading } from "@/components/sections/home/section-heading";
import { StaggerContainer, StaggerItem } from "@/components/motion/stagger";

export function Team() {
  return (
    <section className="bg-brand-gray py-24 lg:py-32 dark:bg-muted">
      <div className="section-container">
        <SectionHeading eyebrow="Leadership" title="The people behind AKHIL Estates" align="center" className="mx-auto" />

        <StaggerContainer className="mt-14 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-6">
          {teamMembers.map((member) => (
            <StaggerItem key={member.id} className="text-center">
              <div className="relative mx-auto size-24 overflow-hidden rounded-full sm:size-28">
                <Image src={member.photo} alt={member.name} fill sizes="112px" className="object-cover" />
              </div>
              <p className="mt-3 text-sm font-semibold">{member.name}</p>
              <p className="text-xs text-muted-foreground">{member.title}</p>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
