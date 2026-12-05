"use client";

import { experience, leadership, type Experience as Exp } from "@/data/portfolio";
import { Icon } from "../Icon";
import { Reveal, SectionHead, Tag } from "../ui";

export function CompanyLogo({ src, style = "contain", size = 56 }: { src: string; style?: Exp["logoStyle"]; size?: number }) {
  if (style === "globalstep") {
    // Crop the swoosh mark out of GlobalStep's wide logo image.
    const k = size / 52;
    return (
      <div
        className="shrink-0 rounded-2xl bg-white"
        style={{ width: size, height: size, backgroundImage: `url(${src})`, backgroundSize: `${343 * k}px ${180 * k}px`, backgroundPosition: `${-86 * k}px ${-62 * k}px`, backgroundRepeat: "no-repeat" }}
        role="img"
        aria-label="GlobalStep logo"
      />
    );
  }
  return (
    <div className="grid shrink-0 place-items-center overflow-hidden rounded-2xl bg-white p-2" style={{ width: size, height: size }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt="" className="h-full w-full object-contain" />
    </div>
  );
}

function EqBars({ color }: { color: string }) {
  return (
    <div className="flex h-8 items-center gap-[3px]" aria-hidden="true">
      {Array.from({ length: 18 }).map((_, i) => (
        <span key={i} className="w-[3px] origin-center rounded-full" style={{ height: "100%", background: color, opacity: 0.7, animation: `eq ${0.6 + (i % 5) * 0.17}s ease-in-out ${i * 0.05}s infinite` }} />
      ))}
    </div>
  );
}

export function Experience() {
  return (
    <section id="experience" className="relative mx-auto max-w-7xl px-6 py-28">
      <SectionHead eyebrow="Experience" title="Where I've" accent="built and shipped" sub="From generative audio research to data science, QA and community building." />

      <div className="relative">
        <div className="absolute bottom-0 left-[27px] top-0 w-px bg-gradient-to-b from-violet via-cyan/50 to-transparent md:left-[31px]" />
        <div className="space-y-10">
          {experience.map((e, i) => (
            <Reveal key={e.company} delay={i * 0.05}>
              <div className="relative grid gap-6 pl-0 md:grid-cols-[64px_1fr]">
                <div className="relative z-10 hidden md:block">
                  <div className="rounded-2xl p-[2px]" style={{ background: `linear-gradient(135deg, ${e.accent}, #22d3ee55)` }}>
                    <CompanyLogo src={e.logo} style={e.logoStyle} size={60} />
                  </div>
                </div>
                <article className="card group relative overflow-hidden rounded-3xl p-6 transition duration-300 hover:-translate-y-1 hover:border-white/15 sm:p-8">
                  <div className="pointer-events-none absolute -right-24 -top-24 h-56 w-56 rounded-full opacity-0 blur-3xl transition duration-500 group-hover:opacity-30" style={{ background: e.accent }} />
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <div className="md:hidden"><CompanyLogo src={e.logo} style={e.logoStyle} size={48} /></div>
                      <div>
                        <h3 className="font-display text-xl font-bold text-white sm:text-2xl">{e.role}</h3>
                        <p className="mt-1 text-muted">
                          <span className="font-medium text-ink">{e.company}</span> · {e.location}
                        </p>
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-xs text-ink/80">
                        <Icon name="calendar" size={13} /> {e.start} – {e.end}
                      </span>
                      <span className="font-mono text-[11px] uppercase tracking-wider" style={{ color: e.accent }}>{e.kind}</span>
                    </div>
                  </div>

                  <p className="mt-5 text-ink/85">{e.summary}</p>
                  <ul className="mt-4 space-y-2.5">
                    {e.points.map((p) => (
                      <li key={p} className="flex gap-3 text-[15px] leading-relaxed text-muted">
                        <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: e.accent }} />
                        {p}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                    <div className="flex flex-wrap gap-3">
                      {e.metrics?.map((m) => (
                        <div key={m.label} className="rounded-xl border border-white/10 bg-black/20 px-3.5 py-2">
                          <span className="font-display text-lg font-bold text-white">{m.value}</span>{" "}
                          <span className="text-xs text-muted">{m.label}</span>
                        </div>
                      ))}
                    </div>
                    {e.company.startsWith("Syntiant") && <EqBars color={e.accent} />}
                  </div>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {e.tags.map((t) => <Tag key={t}>{t}</Tag>)}
                  </div>
                </article>
              </div>
            </Reveal>
          ))}

          {leadership.map((l) => (
            <Reveal key={l.org}>
              <div className="relative grid gap-6 md:grid-cols-[64px_1fr]">
                <div className="relative z-10 hidden md:block">
                  <div className="rounded-2xl bg-gradient-to-br from-violet to-cyan p-[2px]"><CompanyLogo src={l.logo} size={60} /></div>
                </div>
                <article className="card rounded-3xl border-dashed p-6 sm:p-8">
                  <p className="mb-2 flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-violet-300">
                    <Icon name="users" size={14} /> Leadership & community
                  </p>
                  <h3 className="font-display text-xl font-bold text-white sm:text-2xl">{l.role}</h3>
                  <p className="mt-1 font-medium text-ink">{l.org}</p>
                  <p className="mt-4 text-muted">{l.summary}</p>
                  <div className="mt-5 flex flex-wrap gap-2">{l.tags.map((t) => <Tag key={t}>{t}</Tag>)}</div>
                </article>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
