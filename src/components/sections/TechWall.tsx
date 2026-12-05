"use client";

import { useMemo, useState, type CSSProperties } from "react";
import { tech, type Tech } from "@/data/tech";
import { SectionHead } from "../ui";

const MONO: Record<string, string> = { LiteLLM: "Lite", ChromaDB: "Chr", Pinecone: "Pc" };

// Shown in the center of the wall.
const PRIORITY = ["Python", "JavaScript", "Java", "C", "C++", "C#", "Roboflow", "PyTorch", "Vercel", "Django", "YOLO", "MongoDB", "SQL", "Jupyter", "R", "Google Cloud", "AWS", "NVIDIA"];

function Logo({ t }: { t: Tech }) {
  if (t.type === "mask") return <span className="mask-icon h-11 w-11" style={{ ["--u" as string]: `url(${t.src})`, ["--c" as string]: t.color } as CSSProperties} />;
  // eslint-disable-next-line @next/next/no-img-element
  if (t.type === "img") return <img src={t.src} alt="" loading="lazy" className={`h-11 w-11 object-contain ${["LangGraph", "DSPy"].includes(t.name) ? "rounded-lg bg-white/90 p-1" : ""}`} />;
  return <span className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-violet to-cyan text-sm font-extrabold text-bg">{MONO[t.name] ?? t.name.slice(0, 2)}</span>;
}

export function TechWall() {
  const [cat, setCat] = useState("All");
  const cats = useMemo(() => [...new Set(tech.map((t) => t.cat))], []);

  // Core tools go in the four center columns; everything else (category-interleaved) fills the sides.
  // Each column's list is repeated until it is tall enough, then doubled so the scroll loops seamlessly.
  const columns = useMemo(() => {
    const core = PRIORITY.map((n) => tech.find((t) => t.name === n)).filter(Boolean) as Tech[];
    const rest = tech.filter((t) => !PRIORITY.includes(t.name));
    const buckets = cats.map((c) => rest.filter((t) => t.cat === c));
    const mixed: Tech[] = [];
    for (let i = 0; mixed.length < rest.length; i++) buckets.forEach((b) => b[i] && mixed.push(b[i]));
    const CENTER = [5, 6, 7, 8];
    const NC = 14;
    const sideIdx = Array.from({ length: NC }, (_, i) => i).filter((i) => !CENTER.includes(i));
    const cols: Tech[][] = Array.from({ length: NC }, () => []);
    core.forEach((t, i) => cols[CENTER[i % CENTER.length]].push(t));
    mixed.forEach((t, i) => cols[sideIdx[i % sideIdx.length]].push(t));
    // Every column gets exactly LEN cards (cycling its own list) so all columns are the same height: no gaps.
    const LEN = 12;
    return cols.map((base) => Array.from({ length: LEN }, (_, i) => base[i % base.length]));
  }, [cats]);

  return (
    <section id="skills" className="relative py-28">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHead eyebrow="Tech stack" title="The tools I" accent="build with" sub={`${tech.length} languages, frameworks, models and platforms. Hover the wall to pause it, then pick a category to light up its tools.`} />
        <div className="-mt-4 flex flex-wrap gap-2" role="tablist" aria-label="Filter technologies">
          {["All", ...cats].map((c) => {
            const n = c === "All" ? tech.length : tech.filter((t) => t.cat === c).length;
            const on = cat === c;
            return (
              <button
                key={c} role="tab" aria-selected={on} onClick={() => setCat(c)}
                className={`rounded-full border px-3.5 py-1.5 text-sm transition ${on ? "border-violet bg-gradient-to-r from-violet/25 to-cyan/20 text-white" : "border-white/10 bg-white/[0.03] text-ink/75 hover:border-violet/50"}`}
              >
                {c} <span className={`ml-1 text-xs ${on ? "text-cyan" : "text-dim"}`}>{n}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className={`wall relative mt-6 h-[680px] overflow-hidden ${cat !== "All" ? "dim" : ""}`}>
        <div className="wall-plane absolute left-1/2 top-1/2 flex gap-5">
          {columns.map((col, c) => (
            // No flex gap here: each card carries its own bottom padding so both copies are identical and -50% lands exactly on the seam.
            <div key={c} className="wall-col flex flex-col" style={{ animationDuration: `${col.length * 4.2}s` }}>
              {[...col, ...col].map((t, k) => (
                <div key={`${t.name}-${k}`} className="pb-5">
                  <div
                    title={t.name}
                    className={`tcard card flex h-[124px] w-[124px] flex-col items-center justify-center gap-2.5 rounded-[22px] px-2 text-center text-xs text-ink/80 ${cat === t.cat ? "hit" : ""}`}
                    style={{ ["--c" as string]: t.color } as CSSProperties}
                  >
                    <Logo t={t} />
                    <span>{t.name}</span>
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_65%_at_center,transparent_40%,#0a0e1a_92%),linear-gradient(#0a0e1a,transparent_14%,transparent_86%,#0a0e1a)]" />
      </div>

      {/* Accessible plain list for screen readers / SEO */}
      <ul className="sr-only">{tech.map((t) => <li key={t.name}>{t.name} ({t.cat})</li>)}</ul>
    </section>
  );
}
