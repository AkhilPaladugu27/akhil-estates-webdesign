import Image from "next/image";

export function AboutHero() {
  return (
    <section className="relative flex h-[52vh] min-h-[420px] items-end overflow-hidden pt-28">
      <Image
        src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2200&auto=format&fit=crop"
        alt="AKHIL Estates team"
        fill
        priority
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/40 to-transparent" />
      <div className="section-container relative z-10 pb-16">
        <p className="text-sm font-semibold uppercase tracking-[0.15em] text-white/80">About Us</p>
        <h1 className="mt-3 max-w-2xl text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">
          Real estate, guided by craft.
        </h1>
      </div>
    </section>
  );
}
