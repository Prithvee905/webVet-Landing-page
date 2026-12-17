import React from "react";
import Reveal from "./Reveal";

interface SectionProps {
  id?: string;
  eyebrow?: string;
  title: string;
  intro?: React.ReactNode;
  children: React.ReactNode;
  tone?: "base" | "alt";
  /** Hidden on phones to keep the page short; still present for desktop and search engines. */
  desktopOnly?: boolean;
}

export default function Section({ id, eyebrow, title, intro, children, tone = "base", desktopOnly }: SectionProps) {
  return (
    <section id={id} aria-labelledby={id ? `${id}-title` : undefined} className={`relative scroll-mt-16 overflow-hidden py-11 sm:py-28 ${desktopOnly ? "max-sm:hidden " : ""}${tone === "alt" ? "bg-alt" : ""}`}>
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mx-auto mb-7 max-w-3xl sm:mb-12 text-center">
            {eyebrow && <p className="mb-2 text-xs font-medium sm:mb-3 sm:text-sm uppercase tracking-widest text-brand">{eyebrow}</p>}
            <h2 id={id ? `${id}-title` : undefined} className="text-balance text-2xl font-semibold tracking-tight text-fg sm:text-4xl">{title}</h2>
            {intro && <p className="mt-3 text-pretty text-sm leading-relaxed text-soft sm:mt-4 sm:text-lg">{intro}</p>}
          </div>
        </Reveal>
        <Reveal delay={120}>{children}</Reveal>
      </div>
    </section>
  );
}
