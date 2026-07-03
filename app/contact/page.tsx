import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";

import { ContactForm } from "@/components/contact/contact-form";
import { FAQ } from "@/components/contact/faq";
import { PropertyLocationMap } from "@/components/property/property-location-map";
import { SectionHeading } from "@/components/sections/home/section-heading";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Get in touch with AKHIL Estates — schedule a consultation, ask a question, or visit one of our offices.",
};

export default function ContactPage() {
  return (
    <div className="pt-32 pb-24">
      <div className="section-container pb-12">
        <p className="text-sm font-semibold uppercase tracking-[0.15em] text-primary">Contact</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">Let&apos;s find your next home</h1>
        <p className="mt-4 max-w-2xl text-muted-foreground">
          Whether you&apos;re buying, selling, or simply exploring the market, our advisors are here to help.
        </p>
      </div>

      <div className="section-container grid grid-cols-1 gap-12 lg:grid-cols-[1fr_400px]">
        <ContactForm />

        <div className="flex flex-col gap-6">
          <div className="rounded-2xl border border-border bg-card p-6">
            <h3 className="mb-4 text-lg font-semibold">Get in touch</h3>
            <div className="flex flex-col gap-4 text-sm">
              <a href="tel:+13105550100" className="flex items-center gap-3 text-muted-foreground hover:text-primary">
                <span className="flex size-9 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <Phone className="size-4" />
                </span>
                +1 (310) 555-0100
              </a>
              <a href="mailto:hello@akhilestates.com" className="flex items-center gap-3 text-muted-foreground hover:text-primary">
                <span className="flex size-9 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <Mail className="size-4" />
                </span>
                hello@akhilestates.com
              </a>
              <div className="flex items-center gap-3 text-muted-foreground">
                <span className="flex size-9 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <MapPin className="size-4" />
                </span>
                8899 Beverly Blvd, Los Angeles, CA 90048
              </div>
            </div>
          </div>

          <PropertyLocationMap address="8899 Beverly Blvd, Los Angeles, CA 90048" />
        </div>
      </div>

      <div className="section-container mt-24">
        <SectionHeading eyebrow="FAQ" title="Frequently asked questions" align="center" className="mx-auto" />
        <div className="mt-12">
          <FAQ />
        </div>
      </div>
    </div>
  );
}
