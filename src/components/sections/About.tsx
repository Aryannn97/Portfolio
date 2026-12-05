"use client";

import { profile } from "@/data/portfolio";
import { Icon } from "../Icon";
import { Reveal, SectionHead } from "../ui";

export function About() {
  return (
    <section id="about" className="relative mx-auto max-w-7xl px-6 py-28">
      <SectionHead eyebrow="About me" title="Turning research into" accent="real AI products" />
      <div className="grid items-center gap-16 lg:grid-cols-[400px_1fr]">
        <Reveal className="relative mx-auto">
          <div className="relative h-[340px] w-[340px] sm:h-[380px] sm:w-[380px]">
            <div className="absolute inset-0 animate-[radar_14s_linear_infinite] rounded-[40%] bg-[conic-gradient(from_0deg,#8b5cf6,#22d3ee,#8b5cf6_60%,transparent_70%,#8b5cf6)] opacity-80 blur-[2px]" />
            <div className="absolute inset-[5px] overflow-hidden rounded-[38%] bg-bg">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={profile.photo} alt="Aryan Dandwekar" className="h-full w-full scale-[1.15] object-cover object-[50%_20%] transition duration-700 hover:scale-[1.22]" />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-violet/30 via-transparent to-transparent mix-blend-overlay" />
            </div>
            <div className="glass absolute -left-6 top-10 flex items-center gap-2 rounded-xl px-3 py-2 text-sm" style={{ animation: "float-y 5s ease-in-out infinite" }}>
              <Icon name="cap" size={16} className="text-cyan" /> MS AI @ SJSU
            </div>
            <div className="glass absolute -right-4 bottom-14 flex items-center gap-2 rounded-xl px-3 py-2 text-sm" style={{ animation: "float-y 6s ease-in-out 1s infinite" }}>
              <Icon name="pin" size={16} className="text-violet-300" /> San José, CA
            </div>
            <div className="glass absolute -bottom-3 left-10 flex items-center gap-2 rounded-xl px-3 py-2 text-sm" style={{ animation: "float-y 5.5s ease-in-out .5s infinite" }}>
              <Icon name="trophy" size={16} className="text-amber-300" /> Hackathon winner
            </div>
          </div>
        </Reveal>

        <div>
          {profile.bio.map((p, i) => (
            <Reveal key={i} delay={i * 0.08}>
              <p className="mb-5 text-lg leading-relaxed text-ink/85">{p}</p>
            </Reveal>
          ))}
          <Reveal delay={0.2} className="mt-10 grid grid-cols-3 gap-4">
            {profile.stats.map((s) => (
              <div key={s.label} className="card group rounded-2xl p-5 transition hover:border-violet/40">
                <p className="font-display text-4xl font-bold text-white transition group-hover:grad-text">{s.value}</p>
                <p className="mt-1 text-sm text-muted">{s.label}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
