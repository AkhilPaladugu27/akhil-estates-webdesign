import { Hero } from "@/components/sections/home/hero";
import { FeaturedListings } from "@/components/sections/home/featured-listings";
import { WhyChooseUs } from "@/components/sections/home/why-choose-us";
import { LuxuryProjects } from "@/components/sections/home/luxury-projects";
import { AgentsPreview } from "@/components/sections/home/agents-preview";
import { Testimonials } from "@/components/sections/home/testimonials";
import { BlogPreview } from "@/components/sections/home/blog-preview";
import { CTA } from "@/components/sections/home/cta";

export default function Home() {
  return (
    <>
      <Hero />
      <FeaturedListings />
      <WhyChooseUs />
      <LuxuryProjects />
      <AgentsPreview />
      <Testimonials />
      <BlogPreview />
      <CTA />
    </>
  );
}
