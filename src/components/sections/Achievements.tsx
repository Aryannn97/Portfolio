"use client";

import { achievements, hackathon } from "@/data/portfolio";
import { Icon } from "../Icon";
import { Reveal, SectionHead } from "../ui";

export function Achievements() {
  return (
    <section id="achievements" className="relative mx-auto max-w-7xl px-6 py-28">
      <SectionHead eyebrow="Achievements" title="Wins and" accent="recognition" />

      {/* Trophy spotlight */}
      <Reveal>
        <div className="relative overflow-hidden rounded-[32px] border border-amber-400/30 bg-gradient-to-br from-[#1f1708] via-[#120f12] to-[#0b0e1a] p-8 sm:p-12">
          <div className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full bg-amber-400/20 blur-[100px]" />
          <div className="pointer-events-none absolute bottom-0 left-1/3 h-40 w-96 rounded-full bg-violet/10 blur-[80px]" />
          <div className="relative grid items-center gap-10 lg:grid-cols-[auto_1fr]">
            <div className="relative mx-auto grid h-40 w-40 place-items-center">
              <div className="absolute inset-0 rounded-full bg-[conic-gradient(from_0deg,#fbbf24,#f59e0b,#fde68a,#fbbf24)] opacity-30 blur-xl" style={{ animation: "radar 8s linear infinite" }} />
              <div className="shine relative grid h-32 w-32 place-items-center rounded-full bg-gradient-to-br from-amber-300 via-amber-500 to-amber-700 text-[#1a1203] shadow-[0_0_60px_-10px_rgba(251,191,36,.8)]" style={{ animation: "float-y 4s ease-in-out infinite" }}>
                <Icon name="trophy" size={58} />
              </div>
            </div>
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.25em] text-amber-300">🏆 {hackathon.date} · {hackathon.place}</p>
              <h3 className="mt-3 font-display text-3xl font-bold text-white sm:text-4xl">
                {hackathon.title}
              </h3>
              <p className="mt-2 text-lg text-amber-100/80">{hackathon.event}</p>
              <p className="mt-5 max-w-3xl leading-relaxed text-ink/80">{hackathon.summary}</p>
              <div className="mt-6 flex flex-wrap items-center gap-3 text-sm">
                <span className="rounded-full border border-amber-400/40 bg-amber-400/10 px-3 py-1.5 text-amber-100">👑 {hackathon.role}</span>
                <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-ink/80">Sponsored by Google DeepMind</span>
                <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-ink/80">☁️ {hackathon.prize}</span>
              </div>
              <div className="mt-6 flex flex-wrap items-center gap-5">
                <a href={hackathon.link} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-amber-300 to-amber-500 px-5 py-2.5 text-sm font-semibold text-[#1a1203] transition hover:scale-[1.03]">
                  Try {hackathon.project} <Icon name="arrow" size={15} />
                </a>
                <p className="text-sm text-muted">
                  Team: {hackathon.team.join(", ")}
                </p>
              </div>
            </div>
          </div>
        </div>
      </Reveal>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {achievements.slice(1).map((a, i) => (
          <Reveal key={a.title} delay={i * 0.08}>
            <div className="card group h-full rounded-3xl p-7 transition hover:-translate-y-1 hover:border-violet/40">
              <div className="flex items-start gap-4">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-violet/30 to-cyan/20 text-cyan">
                  <Icon name={a.icon} size={22} />
                </span>
                <div>
                  <p className="font-mono text-xs text-dim">{a.date}</p>
                  <h4 className="mt-1 font-display text-xl font-bold text-white">{a.title}</h4>
                  <p className="mt-1 text-sm text-muted">{a.org}</p>
                  <p className="mt-3 text-ink/80">{a.text}</p>
                  {a.link && (
                    <a href={a.link} target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-cyan hover:underline">
                      {a.linkLabel} <Icon name="arrow" size={14} />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
