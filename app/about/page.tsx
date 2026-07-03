import type { Metadata } from "next";

import { AboutHero } from "@/components/sections/about/page-hero";
import { Story } from "@/components/sections/about/story";
import { Stats } from "@/components/sections/about/stats";
import { Timeline } from "@/components/sections/about/timeline";
import { Team } from "@/components/sections/about/team";
import { CTA } from "@/components/sections/home/cta";

export const metadata: Metadata = {
  title: "About Us",
  description: "Learn about AKHIL Estates' story, mission, and the advisors behind our nationwide luxury real estate practice.",
};

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <Story />
      <Stats />
      <Timeline />
      <Team />
      <CTA />
    </>
  );
}
