"use client";

import Link from "next/link";
import { useState } from "react";
import { Send } from "lucide-react";
import { FacebookIcon, InstagramIcon, LinkedinIcon, TwitterIcon } from "@/components/icons/social-icons";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { mainNav } from "@/data/nav";

export function Footer() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email) return;
    setSubmitted(true);
    setEmail("");
  }

  return (
    <footer className="relative border-t border-border bg-brand-dark text-white">
      <div className="section-container grid gap-12 py-20 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div>
          <Link href="/" className="flex items-center gap-2.5">
            <span className="flex size-9 items-center justify-center rounded-full bg-brand-blue text-sm font-bold text-white">
              A
            </span>
            <span className="text-lg font-semibold tracking-tight">
              AKHIL <span className="font-light text-white/60">Estates</span>
            </span>
          </Link>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/60">
            A premium real estate studio representing the world&apos;s most distinctive villas, penthouses, and
            estates — with a design-first approach to every client relationship.
          </p>
          <div className="mt-6 flex items-center gap-3">
            {[InstagramIcon, TwitterIcon, FacebookIcon, LinkedinIcon].map((Icon, i) => (
              <a
                key={i}
                href="#"
                aria-label="Social link"
                className="flex size-10 items-center justify-center rounded-full border border-white/15 transition-colors hover:bg-white/10"
              >
                <Icon className="size-4" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <p className="mb-4 text-sm font-semibold uppercase tracking-wider text-white/50">Navigate</p>
          <ul className="flex flex-col gap-3">
            {mainNav.map((item) => (
              <li key={item.label}>
                <Link href={item.href} className="text-sm text-white/70 transition-colors hover:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="mb-4 text-sm font-semibold uppercase tracking-wider text-white/50">Company</p>
          <ul className="flex flex-col gap-3">
            {[
              { label: "About Us", href: "/about" },
              { label: "Our Agents", href: "/agents" },
              { label: "Journal", href: "/blog" },
              { label: "Contact", href: "/contact" },
              { label: "Privacy Policy", href: "#" },
            ].map((l) => (
              <li key={l.label}>
                <Link href={l.href} className="text-sm text-white/70 transition-colors hover:text-white">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="mb-4 text-sm font-semibold uppercase tracking-wider text-white/50">Stay in the loop</p>
          <p className="mb-4 text-sm text-white/60">
            Curated listings and market insight, delivered monthly. No spam, ever.
          </p>
          {submitted ? (
            <p className="rounded-xl bg-white/10 px-4 py-3 text-sm text-white">Thanks — you&apos;re subscribed.</p>
          ) : (
            <form onSubmit={handleSubmit} className="flex gap-2">
              <Input
                type="email"
                required
                placeholder="you@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="border-white/15 bg-white/5 text-white placeholder:text-white/40 focus-visible:ring-brand-blue"
              />
              <Button type="submit" size="icon" aria-label="Subscribe">
                <Send className="size-4" />
              </Button>
            </form>
          )}
        </div>
      </div>

      <div className="section-container flex flex-col items-center justify-between gap-3 border-t border-white/10 py-6 text-xs text-white/50 sm:flex-row">
        <p>© {new Date().getFullYear()} AKHIL Estates. All rights reserved.</p>
        <p>Designed with precision, built for distinction.</p>
      </div>
    </footer>
  );
}
