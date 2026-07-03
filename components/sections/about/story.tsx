import { ImageReveal } from "@/components/motion/image-reveal";
import { Reveal } from "@/components/motion/reveal";

export function Story() {
  return (
    <section className="section-container py-24 lg:py-32">
      <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-2">
        <ImageReveal
          src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1400&auto=format&fit=crop"
          alt="Interior design detail"
          width={800}
          height={960}
          wrapperClassName="aspect-[4/5] rounded-3xl order-2 lg:order-1"
        />
        <div className="order-1 lg:order-2">
          <Reveal variant="fade-up">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.15em] text-primary">Our Story</p>
          </Reveal>
          <Reveal variant="fade-up" delay={0.08}>
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              Founded on the belief that a home should feel inevitable.
            </h2>
          </Reveal>
          <Reveal variant="fade-up" delay={0.16}>
            <p className="mt-6 leading-relaxed text-muted-foreground">
              AKHIL Estates was founded in 2008 with a simple conviction: that buying or selling a home is one of
              life&apos;s most significant decisions, and it deserves an experience to match. What began as a
              three-person team in coastal California has grown into a nationwide studio trusted by discerning
              clients across twelve markets.
            </p>
          </Reveal>
          <Reveal variant="fade-up" delay={0.24}>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Today, our advisors combine deep local expertise with a design-forward approach to marketing,
              negotiation, and client care — treating every listing as a story worth telling well.
            </p>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-3">
            {[
              { title: "Our Mission", body: "Deliver real estate experiences defined by trust, craft, and results." },
              { title: "Our Vision", body: "To be the most trusted name in luxury real estate nationwide." },
              { title: "Our Values", body: "Integrity, discretion, and an obsession with the details that matter." },
            ].map((v) => (
              <Reveal key={v.title} variant="fade-up">
                <div className="rounded-2xl border border-border p-5">
                  <h3 className="font-semibold">{v.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{v.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
