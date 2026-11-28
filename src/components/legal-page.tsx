import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

import { SiteFooter, SiteHeader } from "@/components/site-chrome";
import { site } from "@/lib/site";

export function LegalPage({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <article className="mx-auto max-w-3xl px-5 py-16 sm:px-8 sm:py-24">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="mt-4 font-display text-4xl font-medium leading-[1.05] sm:text-5xl">
          {title}
        </h1>
        <div className="mt-10 space-y-8 text-base leading-relaxed text-muted-foreground">
          {children}
        </div>
        <p className="mt-12 text-sm text-muted-foreground">
          <Link to="/" className="font-medium text-primary hover:underline">
            Back to net0 home
          </Link>
        </p>
      </article>
      <SiteFooter />
    </main>
  );
}

export function LegalSection({ heading, children }: { heading: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="font-display text-2xl font-medium text-foreground">{heading}</h2>
      <div className="mt-3 space-y-3">{children}</div>
    </section>
  );
}

export function ContactEmail() {
  return (
    <a className="font-medium text-primary hover:underline" href={`mailto:${site.email}`}>
      {site.email}
    </a>
  );
}
