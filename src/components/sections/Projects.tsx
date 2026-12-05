"use client";

import { projects, type Project } from "@/data/portfolio";
import { Brand, Icon } from "../Icon";
import { Reveal, SectionHead, Tag } from "../ui";
import { DepositVisual, NidsVisual } from "./ProjectVisuals";
import { AliveVisual, MedAgentVisual, SafetyVisual, VoiceVisual } from "./ProjectVisuals2";

const VISUALS: Record<Project["id"], () => React.ReactElement> = {
  deposit: DepositVisual,
  medagent: MedAgentVisual,
  voice: VoiceVisual,
  safety: SafetyVisual,
  alive: AliveVisual,
  nids: NidsVisual,
};

export function Projects() {
  return (
    <section id="projects" className="relative mx-auto max-w-7xl px-6 py-28">
      <SectionHead eyebrow="Featured projects" title="Things I've" accent="engineered" sub="Each preview shows what the system actually does, with a one-line plain-words summary for every project." />
      <div className="space-y-24">
        {projects.map((p, i) => {
          const Visual = VISUALS[p.id];
          const flip = i % 2 === 1;
          const featured = p.id === "deposit";
          return (
            <Reveal key={p.id}>
              <article id={`project-${p.id}`} className="scroll-mt-24 grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
                <div className={`relative ${p.id === "medagent" ? "h-[440px]" : "h-[340px] sm:h-[370px]"} ${flip ? "lg:order-2" : ""}`}>
                  <div className="pointer-events-none absolute -inset-6 rounded-[40px] opacity-40 blur-3xl" style={{ background: `radial-gradient(circle at 50% 50%, ${p.accent}55, transparent 70%)` }} />
                  <div className="relative h-full transition duration-500 hover:-translate-y-1 hover:rotate-[-0.4deg]">
                    <Visual />
                  </div>
                </div>

                <div>
                  <div className="mb-4 flex flex-wrap items-center gap-3">
                    <span className="font-mono text-sm" style={{ color: p.accent }}>0{i + 1}</span>
                    <span className="h-px w-10" style={{ background: p.accent }} />
                    {p.badge && (
                      <span className={`rounded-full px-3 py-1 text-xs font-semibold ${featured ? "shine bg-gradient-to-r from-amber-400 to-yellow-200 text-[#1a1203]" : "border border-white/15 bg-white/5 text-ink"}`}>
                        {p.badge}
                      </span>
                    )}
                  </div>
                  <h3 className="font-display text-3xl font-bold text-white sm:text-4xl">{p.title}</h3>
                  <p className="mt-2 text-lg" style={{ color: p.accent }}>{p.tagline}</p>
                  <div className="mt-5 rounded-2xl border p-4" style={{ borderColor: `${p.accent}40`, background: `${p.accent}0d` }}>
                    <p className="mb-1 flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-widest" style={{ color: p.accent }}>
                      <Icon name="sparkles" size={13} /> In plain words
                    </p>
                    <p className="leading-relaxed text-white">{p.plain}</p>
                  </div>
                  <p className="mt-5 leading-relaxed text-ink/80">{p.description}</p>
                  <ul className="mt-5 space-y-2">
                    {p.highlights.map((h) => (
                      <li key={h} className="flex gap-3 text-[15px] text-muted">
                        <Icon name="check" size={16} className="mt-1 shrink-0" style={{ color: p.accent }} />
                        {h}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 flex flex-wrap gap-3">
                    {p.metrics.map((m) => (
                      <div key={m.label} className="card rounded-xl px-4 py-2.5">
                        <p className="font-display text-xl font-bold text-white">{m.value}</p>
                        <p className="text-xs text-muted">{m.label}</p>
                      </div>
                    ))}
                  </div>
                  <div className="mt-5 flex flex-wrap gap-2">{p.tags.map((t) => <Tag key={t} color={p.accent}>{t}</Tag>)}</div>
                  {(p.link || p.repo) && (
                    <div className="mt-7 flex flex-wrap gap-3">
                      {p.link && (
                        <a href={p.link} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-bg transition hover:scale-[1.03]" style={{ background: p.accent }}>
                          Try it live <Icon name="arrow" size={15} />
                        </a>
                      )}
                      {p.repo && (
                        <a href={p.repo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-sm font-semibold text-white transition hover:border-white/40">
                          <Brand name="github" size={16} color="#fff" /> Code
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
