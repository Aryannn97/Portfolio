"use client";

import { education } from "@/data/portfolio";
import { Icon } from "../Icon";
import { Reveal, SectionHead } from "../ui";
import { CompanyLogo } from "./Experience";

export function Education() {
  return (
    <section id="education" className="relative mx-auto max-w-7xl px-6 py-28">
      <SectionHead eyebrow="Education" title="Where I" accent="learned" />
      <div className="grid gap-6 lg:grid-cols-2">
        {education.map((e, i) => (
          <Reveal key={e.school} delay={i * 0.08}>
            <article className="card group relative h-full overflow-hidden rounded-3xl p-7 transition hover:-translate-y-1 hover:border-cyan/30 sm:p-8">
              <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-cyan/10 blur-3xl transition group-hover:bg-violet/20" />
              <div className="flex items-start gap-5">
                <CompanyLogo src={e.logo} size={64} />
                <div>
                  <p className="inline-flex items-center gap-1.5 font-mono text-xs text-dim"><Icon name="calendar" size={13} /> {e.start} – {e.end}</p>
                  <h3 className="mt-1.5 font-display text-xl font-bold text-white sm:text-2xl">{e.school}</h3>
                  <p className="mt-1 text-cyan">{e.degree}</p>
                  <p className="mt-1 inline-flex items-center gap-1.5 text-sm text-muted"><Icon name="pin" size={14} /> {e.location}</p>
                </div>
              </div>
              <p className="mb-3 mt-6 font-mono text-[11px] uppercase tracking-widest text-dim">Coursework</p>
              <div className="flex flex-wrap gap-2">
                {e.coursework.map((c) => (
                  <span key={c} className="rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1 text-sm text-ink/80">{c}</span>
                ))}
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
