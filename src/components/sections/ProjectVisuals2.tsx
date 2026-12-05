"use client";

import { useEffect, useState } from "react";

/** Ticks `stage` from 0..stages-1 every `ms`, looping forever. Also returns a fine-grained 0..1 progress within the stage. */
function useStages(stages: number, ms: number) {
  const [t, setT] = useState(0);
  useEffect(() => {
    const step = 50;
    const id = setInterval(() => setT((x) => (x + step) % (stages * ms)), step);
    return () => clearInterval(id);
  }, [stages, ms]);
  return { stage: Math.floor(t / ms), p: (t % ms) / ms };
}

function Chrome({ label, children, right, light = false }: { label: string; children: React.ReactNode; right?: React.ReactNode; light?: boolean }) {
  return (
    <div className={`relative h-full overflow-hidden rounded-2xl border shadow-2xl ${light ? "border-white/20 bg-[#f4f6fa]" : "border-white/10 bg-[#070a14]"}`}>
      <div className={`flex items-center justify-between border-b px-4 py-2.5 ${light ? "border-slate-200 bg-white" : "border-white/5 bg-white/[0.02]"}`}>
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
          <span className={`ml-3 font-mono text-[11px] ${light ? "text-slate-500" : "text-dim"}`}>{label}</span>
        </div>
        {right}
      </div>
      <div className="relative h-[calc(100%-41px)]">{children}</div>
    </div>
  );
}

/* ═════════════ Real-Time Voice Cloning: record → encode → type → synthesize ═════════════ */
const REF_TEXT = "“Hi, I'm Aryan, and this is my voice.”";
const NEW_TEXT = "Welcome to my portfolio. Nice to meet you!";
const bar = (i: number, seed = 1) => 18 + Math.abs(Math.sin(i * 1.37 * seed) * Math.cos(i * 0.41 + seed)) * 82;

export function VoiceVisual() {
  const { stage, p } = useStages(4, 2600);
  const steps = ["Record", "Encode", "Type", "Synthesize"];
  const N = 46;
  return (
    <Chrome label="voice-clone · live demo" right={<span className="font-mono text-[10px] text-cyan">real-time</span>}>
      <div className="flex h-full flex-col p-4">
        {/* stepper */}
        <div className="mb-4 flex items-center gap-2">
          {steps.map((s, i) => (
            <div key={s} className="flex flex-1 items-center gap-2">
              <span className={`grid h-6 w-6 shrink-0 place-items-center rounded-full font-mono text-[10px] font-bold transition ${i < stage ? "bg-cyan text-bg" : i === stage ? "bg-gradient-to-br from-violet to-cyan text-white ring-4 ring-cyan/20" : "bg-white/5 text-dim"}`}>
                {i < stage ? "✓" : i + 1}
              </span>
              <span className={`text-[11px] ${i <= stage ? "text-white" : "text-dim"}`}>{s}</span>
              {i < 3 && <span className={`h-px flex-1 ${i < stage ? "bg-cyan" : "bg-white/10"}`} />}
            </div>
          ))}
        </div>

        {/* reference clip (always visible) */}
        <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-3">
          <span className={`relative grid h-10 w-10 shrink-0 place-items-center rounded-full ${stage === 0 ? "bg-red-500" : "bg-white/10"}`}>
            {stage === 0 && <span className="absolute inset-0 animate-ping rounded-full bg-red-500/50" />}
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round"><rect x="9" y="3" width="6" height="11" rx="3" /><path d="M5 11a7 7 0 0 0 14 0M12 18v3" /></svg>
          </span>
          <div className="min-w-0 flex-1">
            <div className="flex justify-between font-mono text-[10px] text-dim">
              <span>{stage === 0 ? "● recording your voice…" : "reference clip"}</span>
              <span>{stage === 0 ? (p * 10).toFixed(1) : "10.0"}s</span>
            </div>
            <div className="mt-1 flex h-7 items-center gap-[2px]">
              {Array.from({ length: N }).map((_, i) => {
                const on = stage > 0 || i / N < p;
                return <span key={i} className="flex-1 rounded-full transition-all duration-150" style={{ height: on ? `${bar(i)}%` : "8%", background: on ? (stage === 0 ? "#f87171" : "#94a3b8") : "rgba(255,255,255,.08)" }} />;
              })}
            </div>
            <p className="mt-1 truncate text-[11px] text-ink/70">{stage === 0 ? REF_TEXT.slice(0, Math.ceil(REF_TEXT.length * p)) : REF_TEXT}</p>
          </div>
        </div>

        {/* stage area */}
        <div className="relative mt-3 flex-1 overflow-hidden rounded-xl border border-white/5 bg-black/30 p-3">
          {stage <= 1 && (
            <div className="flex h-full items-center gap-4">
              <div className="shrink-0 text-center">
                <span className="block rounded-lg border border-cyan/40 bg-cyan/10 px-2.5 py-1.5 font-mono text-[10px] text-cyan">Speaker Encoder</span>
                <span className="mt-1 block font-mono text-[9px] text-dim">GE2E</span>
              </div>
              <div className="flex-1">
                <p className="mb-1.5 font-mono text-[10px] text-dim">speaker embedding · 256-d d-vector</p>
                <div className="grid grid-cols-16 gap-[3px]" style={{ gridTemplateColumns: "repeat(16,1fr)" }}>
                  {Array.from({ length: 64 }).map((_, i) => {
                    const lit = stage === 1 && i / 64 < p * 1.2;
                    const v = Math.abs(Math.sin(i * 2.3));
                    return <span key={i} className="aspect-square rounded-[3px] transition-all duration-200" style={{ background: lit ? `rgba(${Math.round(139 - v * 105)}, ${Math.round(92 + v * 119)}, 238, ${(0.35 + v * 0.65).toFixed(2)})` : "rgba(255,255,255,.05)" }} />;
                  })}
                </div>
                <p className="mt-1.5 text-[11px] text-ink/70">{stage === 0 ? "Waiting for audio…" : "Learning what makes this voice unique"}</p>
              </div>
            </div>
          )}
          {stage === 2 && (
            <div className="flex h-full flex-col justify-center gap-3">
              <div className="rounded-lg border border-violet/40 bg-violet/10 px-3 py-2 text-[13px] text-white">
                {NEW_TEXT.slice(0, Math.ceil(NEW_TEXT.length * Math.min(1, p * 1.4)))}
                <span className="caret" />
              </div>
              <div className="flex items-center gap-2">
                <span className="shrink-0 rounded-md border border-cyan/40 bg-cyan/10 px-2 py-1 font-mono text-[10px] text-cyan">Tacotron2</span>
                <div className="grid h-10 flex-1 overflow-hidden rounded" style={{ gridTemplateColumns: "repeat(40,1fr)" }}>
                  {Array.from({ length: 40 }).map((_, x) => (
                    <div key={x} className="flex flex-col-reverse">
                      {Array.from({ length: 6 }).map((_, y) => {
                        const v = Math.abs(Math.sin(x * 0.5 + y * 0.8) * Math.cos(x * 0.17 - y * 0.4));
                        const on = x / 40 < p;
                        return <span key={y} className="flex-1" style={{ backgroundColor: on ? `rgba(${Math.round(139 - v * 105)}, ${Math.round(92 + v * 119)}, 238, ${(0.1 + v * 0.85).toFixed(2)})` : "transparent" }} />;
                      })}
                    </div>
                  ))}
                </div>
              </div>
              <p className="font-mono text-[10px] text-dim">text → mel-spectrogram, conditioned on the speaker embedding</p>
            </div>
          )}
          {stage === 3 && (
            <div className="flex h-full flex-col justify-center gap-3">
              <div className="flex items-center gap-3">
                <span className="relative grid h-10 w-10 shrink-0 place-items-center rounded-full bg-gradient-to-br from-violet to-cyan">
                  <span className="absolute inset-0 animate-ping rounded-full bg-cyan/30" />
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0a0e1a" strokeWidth="2.2" strokeLinecap="round"><path d="M11 5 6 9H3v6h3l5 4V5ZM15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13" /></svg>
                </span>
                <div className="flex h-10 flex-1 items-center gap-[2px]">
                  {Array.from({ length: 50 }).map((_, i) => (
                    <span key={i} className="flex-1 rounded-full bg-gradient-to-t from-violet to-cyan" style={{ height: "100%", animation: `eq ${0.45 + (i % 7) * 0.1}s ease-in-out ${i * 0.025}s infinite` }} />
                  ))}
                </div>
              </div>
              <p className="text-[13px] text-white">{NEW_TEXT}</p>
              <div className="flex items-center gap-3 font-mono text-[10px]">
                <span className="rounded bg-emerald-500/15 px-2 py-1 text-emerald-300">✓ spoken in the cloned voice</span>
                <span className="text-dim">WaveRNN vocoder</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </Chrome>
  );
}

/* ═════════════ MedAgent RAG: modeled on the real app UI ═════════════ */
const TRACE = [
  { a: "AGENT: REWRITER", t: "Analyzing input for clinical validity and expanding search vectors…", c: "text-slate-200", s: 0 },
  { a: "AGENT: REWRITER", t: "Generated 3 search strategies.", c: "text-emerald-400", s: 1 },
  { a: "AGENT: RETRIEVER", t: "Scanning Semantic Guidelines (ACC/ADA) and Episodic Memory (PMC-Patients)…", c: "text-slate-200", s: 1 },
  { a: "AGENT: RETRIEVER", t: "Found 4 potential documents from Knowledge Graph.", c: "text-emerald-400", s: 2 },
  { a: "AGENT: CRITIC", t: "Performing discriminative filtering (CRAG)…", c: "text-slate-200", s: 2 },
  { a: "AGENT: CRITIC", t: "Kept 2 high-fidelity sources. Rejected 2 as noise.", c: "text-emerald-400", s: 3 },
  { a: "AGENT: DOCTOR", t: "Synthesizing diagnosis with Citation Grounding…", c: "text-slate-200", s: 3 },
  { a: "SYSTEM", t: "Pipeline finished successfully.", c: "text-emerald-400", s: 4 },
];

export function MedAgentVisual() {
  const { stage } = useStages(6, 1700); // 0..4 active, 5 = hold
  const s = Math.min(stage, 4);
  const steps = ["Query", "Rewrite", "Retrieve", "Critic", "Diagnose"];
  const time = (i: number) => `8:17:${String(19 + i * 3).padStart(2, "0")} PM`;
  return (
    <Chrome light label="MedAgent RAG Architect" right={<span className="flex items-center gap-1.5 rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-medium text-emerald-600"><span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />System Online</span>}>
      <div className="grid h-full grid-cols-[1fr_150px] gap-2 p-2 sm:grid-cols-[110px_1fr_160px]">
        {/* left column */}
        <div className="hidden flex-col gap-2 overflow-hidden sm:flex">
          <div className="rounded-lg border border-slate-200 bg-white p-2">
            <p className="text-[8px] font-semibold uppercase tracking-wider text-slate-500">Clinical scenarios</p>
            {[["Drug-Induced Cough", "PMC-389210"], ["Diabetes Management", "ADA + PMC-451002"], ["Pneumonia Protocol", "IDSA Guidelines"]].map(([a, b]) => (
              <div key={a} className="mt-1.5">
                <p className="text-[9px] font-semibold text-slate-800">{a}</p>
                <p className="text-[8px] text-slate-400">{b}</p>
              </div>
            ))}
          </div>
          <div className="flex-1 rounded-lg border border-slate-200 bg-white p-2">
            <p className="text-[8px] font-semibold text-violet-600">◈ Vector Store (9)</p>
            {[["IDSA-CAP-2019", "Guideline"], ["JNC-8-HTN", "Guideline"], ["ESC-2021-HF", "Guideline"], ["PMC-389210", "Patient"]].map(([a, b]) => (
              <div key={a} className="mt-1.5 rounded border border-slate-100 bg-slate-50 px-1.5 py-1">
                <p className="text-[8px] font-semibold text-slate-700">{a}</p>
                <p className="text-[7px] uppercase text-slate-400">{b}</p>
              </div>
            ))}
          </div>
        </div>

        {/* center */}
        <div className="flex min-w-0 flex-col gap-2 overflow-hidden">
          <div className="flex items-start justify-between rounded-lg border border-slate-200 bg-white px-3 py-2">
            {steps.map((st, i) => (
              <div key={st} className="flex flex-col items-center gap-1">
                <span className={`grid h-6 w-6 place-items-center rounded-full text-[10px] text-white transition-all duration-300 ${i < s || (i === s && stage === 5) ? "bg-emerald-500" : i === s ? "bg-blue-600 ring-4 ring-blue-100" : "bg-slate-200"}`}>
                  {i < s || stage === 5 ? "✓" : i === s ? "●" : ""}
                </span>
                <span className={`text-[8px] ${i === s ? "font-semibold text-blue-700" : "text-slate-500"}`}>{st}</span>
              </div>
            ))}
          </div>
          <div className="flex flex-1 flex-col justify-end gap-1.5 overflow-hidden rounded-lg border border-slate-200 bg-white p-2.5">
            <p className="text-[9px] font-semibold text-slate-600">Clinical Workspace</p>
            <div className="flex items-start gap-1.5">
              <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-slate-800 text-[7px] font-bold text-white">MD</span>
              <span className="rounded-lg bg-slate-100 px-2 py-1 text-[10px] text-slate-800">chest pain, dizziness, numbness, 40 yo female</span>
            </div>
            {s >= 1 && (
              <div className="ml-5 rounded-md border border-blue-100 bg-blue-50 px-2 py-1.5">
                <p className="text-[8px] font-bold text-blue-700">AGENT 1: QUERY REWRITER</p>
                {["Atypical ACS presentation, 40 y/o female chest pain", "Differential: chest pain, dizziness, numbness", "Panic attack vs. hyperventilation with paresthesia"].map((q) => (
                  <p key={q} className="truncate font-mono text-[8px] text-slate-700">→ {q}</p>
                ))}
              </div>
            )}
            {s >= 2 && (
              <div className="ml-5 rounded-md border border-violet-100 bg-white px-2 py-1.5">
                <p className="text-[8px] font-bold text-violet-700">AGENT 2: HYBRID RETRIEVER</p>
                <p className="mt-0.5 text-[9px] font-semibold text-slate-800">2023 AHA/ACC Guideline: Chronic Coronary Disease</p>
                <p className="text-[8px] text-slate-500"><span className="rounded bg-blue-50 px-1 text-blue-600">GUIDELINE (SEMANTIC)</span> ACC-2023-CCD</p>
              </div>
            )}
            {s >= 3 && (
              <div className="ml-5 rounded-md border border-amber-100 bg-amber-50 px-2 py-1">
                <p className="text-[8px] font-bold text-amber-700">AGENT 3: CRITIC (CRAG)</p>
                <p className="text-[8px] text-slate-700">Kept 2 high-fidelity sources · rejected 2 as noise</p>
              </div>
            )}
            {s >= 4 && (
              <div className="ml-5 rounded-md border border-emerald-200 bg-emerald-50 px-2 py-1">
                <p className="text-[8px] font-bold text-emerald-700">AGENT 4: DOCTOR · DIAGNOSIS</p>
                <p className="text-[9px] text-slate-800">Rule out atypical ACS first <span className="rounded bg-blue-100 px-0.5 text-[8px] text-blue-700">[1]</span>; consider anxiety-related paresthesia <span className="rounded bg-violet-100 px-0.5 text-[8px] text-violet-700">[2]</span></p>
              </div>
            )}
          </div>
        </div>

        {/* live trace */}
        <div className="flex flex-col overflow-hidden rounded-lg bg-[#0d1117] p-2 font-mono">
          <div className="mb-1.5 flex items-center justify-between">
            <span className="text-[9px] font-semibold text-white">∿ Live Trace</span>
            <span className="rounded bg-white/10 px-1 text-[7px] text-slate-400">v2.1.0</span>
          </div>
          <div className="flex flex-1 flex-col justify-end gap-1.5 overflow-hidden">
            {TRACE.filter((l) => l.s <= (stage === 5 ? 4 : s)).map((l, i) => (
              <div key={i} className="border-l-2 border-slate-700 pl-1.5">
                <div className="flex justify-between text-[7px]"><span className="font-bold text-blue-400">{l.a}</span><span className="text-slate-500">{time(i)}</span></div>
                <p className={`text-[8px] leading-snug ${l.c}`}>{l.t}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Chrome>
  );
}

/* ═════════════ Construction Safety: person, helmet, vest, mask ═════════════ */
type Worker = { x: number; helmet: boolean; vest: boolean; mask: boolean };
const WORKERS: Worker[] = [
  { x: 62, helmet: true, vest: true, mask: true },
  { x: 150, helmet: false, vest: true, mask: true },
  { x: 238, helmet: true, vest: true, mask: false },
];

function Box({ x, y, w, h, color, label, delay }: { x: number; y: number; w: number; h: number; color: string; label: string; delay: number }) {
  return (
    <g style={{ animation: `pop 5s ease-in-out ${delay}s infinite`, opacity: 0, transformOrigin: `${x + w / 2}px ${y + h / 2}px` }}>
      <rect x={x} y={y} width={w} height={h} fill="none" stroke={color} strokeWidth="1.6" rx="1.5" />
      <rect x={x} y={y - 9} width={label.length * 4.6 + 6} height="9" fill={color} />
      <text x={x + 3} y={y - 2.3} fontSize="6.5" fontFamily="monospace" fontWeight="700" fill="#06140b">{label}</text>
    </g>
  );
}

export function SafetyVisual() {
  const GREEN = "#22c55e", RED = "#ef4444", BLUE = "#38bdf8";
  const count = (k: keyof Worker) => WORKERS.filter((w) => w[k]).length;
  const violations = WORKERS.reduce((n, w) => n + (w.helmet ? 0 : 1) + (w.vest ? 0 : 1) + (w.mask ? 0 : 1), 0);
  return (
    <Chrome label="ppe-detector · CAM 01 (RTSP)" right={<span className="font-mono text-[10px] text-emerald-400">ws ● connected</span>}>
      <div className="grid h-full grid-cols-[1.6fr_1fr]">
        <div className="relative overflow-hidden border-r border-white/5 bg-[#0d1120]">
          <svg viewBox="0 0 300 220" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice">
            <rect width="300" height="220" fill="#10141f" />
            {[0, 1, 2, 3, 4].map((i) => <line key={i} x1={i * 70 - 10} y1="30" x2={i * 70 + 30} y2="220" stroke="#1a2133" strokeWidth="6" />)}
            <rect x="0" y="30" width="300" height="8" fill="#2a1f12" />
            <rect x="0" y="185" width="300" height="35" fill="#161b29" />
            {WORKERS.map((w) => (
              <g key={w.x}>
                <circle cx={w.x} cy="92" r="11" fill="#c08b6a" />
                {w.helmet && <path d={`M${w.x - 13} 89 a13 12 0 0 1 26 0z`} fill="#facc15" />}
                {w.mask && <rect x={w.x - 8} y="94" width="16" height="7" rx="2.5" fill="#e0f2fe" />}
                <rect x={w.x - 16} y="105" width="32" height="50" rx="8" fill="#334155" />
                {w.vest && (<><rect x={w.x - 16} y="105" width="32" height="40" rx="7" fill="#f97316" /><rect x={w.x - 16} y="121" width="32" height="4" fill="#fef3c7" /></>)}
                <rect x={w.x - 13} y="155" width="10" height="28" fill="#2d3346" />
                <rect x={w.x + 3} y="155" width="10" height="28" fill="#2d3346" />
              </g>
            ))}
            {WORKERS.map((w, i) => {
              const d = i * 0.5;
              return (
                <g key={`b${w.x}`}>
                  <Box x={w.x - 26} y={70} w={52} h={116} color={BLUE} label="person" delay={d} />
                  <Box x={w.x - 14} y={77} w={28} h={14} color={w.helmet ? GREEN : RED} label={w.helmet ? "helmet" : "NO-HELMET"} delay={d + 0.3} />
                  <Box x={w.x - 10} y={93} w={20} h={10} color={w.mask ? GREEN : RED} label={w.mask ? "mask" : "NO-MASK"} delay={d + 0.45} />
                  <Box x={w.x - 18} y={110} w={36} h={36} color={w.vest ? GREEN : RED} label={w.vest ? "vest" : "NO-VEST"} delay={d + 0.6} />
                </g>
              );
            })}
          </svg>
          <div className="absolute inset-x-0 h-10 bg-gradient-to-b from-transparent via-orange-400/15 to-transparent" style={{ animation: "scan 3s linear infinite" }} />
          <div className="absolute left-2 top-2 flex items-center gap-1.5 rounded bg-black/60 px-2 py-1 font-mono text-[10px] text-white">
            <span className="h-2 w-2 rounded-full bg-red-500" style={{ animation: "rec 1s steps(1) infinite" }} /> LIVE
          </div>
          <div className="absolute bottom-2 left-2 rounded bg-black/60 px-2 py-1 font-mono text-[10px] text-orange-200">YOLOv8 · real-time · MJPEG</div>
        </div>
        <div className="flex flex-col gap-1.5 p-3 font-mono">
          <p className="text-[10px] uppercase tracking-widest text-dim">Live counts</p>
          {([["Persons", WORKERS.length, BLUE], ["Helmets", count("helmet"), GREEN], ["Vests", count("vest"), GREEN], ["Masks", count("mask"), GREEN], ["Violations", violations, RED]] as const).map(([k, v, c]) => (
            <div key={k} className="flex items-center justify-between rounded-lg border border-white/5 bg-white/[0.03] px-2.5 py-1 text-[11px]">
              <span className="text-muted">{k}</span>
              <span className="text-sm font-bold" style={{ color: c }}>{v}</span>
            </div>
          ))}
          <div className="mt-auto space-y-1 rounded-lg border border-red-500/30 bg-red-500/10 p-2 text-[9px] text-red-200" style={{ animation: "pulse-dot 2s infinite" }}>
            <p>⚠ Worker 2: no helmet</p>
            <p>⚠ Worker 3: no mask</p>
            <p className="text-red-300/60">logged → PostgreSQL</p>
          </div>
        </div>
      </div>
    </Chrome>
  );
}

/* ═════════════ ALIVE: RL communities learning to survive ═════════════ */
const TECHS = ["Fire", "Cooking", "Basic Tools", "Storage"];
const ACTIONS = ["gather food", "gather wood", "research Fire", "gather stone", "gather food", "research Cooking", "conserve", "gather wood", "research Basic Tools", "gather food", "research Storage", "gather stone"];
const TERRAIN = (r: number, c: number) => {
  const v = (r * 7 + c * 13) % 11;
  if ((r === 3 && c === 3) || (r === 3 && c === 4) || (r === 4 && c === 3)) return "camp";
  if (v < 3) return "forest";
  if (v < 5) return "stone";
  if (v < 7) return "berries";
  return "grass";
};

export function AliveVisual() {
  const [turn, setTurn] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setTurn((t) => (t + 1) % 120), 220);
    return () => clearInterval(id);
  }, []);
  const action = ACTIONS[Math.floor(turn / 10) % ACTIONS.length];
  const techDone = Math.min(4, Math.floor(turn / 28));
  const researching = techDone < 4 ? (turn % 28) / 28 : 1;
  const pop = Math.round(40 + 22 * (1 - Math.exp(-turn / 45)) + Math.sin(turn / 6) * 1.5);
  const food = 55 + Math.sin(turn / 8) * 25, wood = 45 + Math.cos(turn / 10) * 25, stone = 30 + Math.sin(turn / 13 + 1) * 18;
  const history = Array.from({ length: 30 }, (_, i) => {
    const t = Math.max(0, turn - (29 - i) * 4);
    return 40 + 22 * (1 - Math.exp(-t / 45)) + Math.sin(t / 6) * 1.5;
  });
  const W = 36, H = 18, OX = 150, OY = 20;
  const tiles: React.ReactElement[] = [];
  for (let r = 0; r < 8; r++)
    for (let c = 0; c < 8; c++) {
      const x = (c - r) * (W / 2) + OX, y = (c + r) * (H / 2) + OY, k = TERRAIN(r, c);
      const fill = { grass: "#2f5d3a", forest: "#244a30", stone: "#4b5563", berries: "#35603c", camp: "#7c5a3a" }[k];
      tiles.push(
        <g key={`${r}-${c}`}>
          <polygon points={`${x},${y} ${x + W / 2},${y + H / 2} ${x},${y + H} ${x - W / 2},${y + H / 2}`} fill={fill} stroke="#0b1220" strokeWidth=".6" />
          {k === "forest" && <polygon points={`${x},${y - 6} ${x + 5},${y + 8} ${x - 5},${y + 8}`} fill="#3f8f4f" />}
          {k === "stone" && <ellipse cx={x} cy={y + 9} rx="5" ry="3" fill="#9ca3af" />}
          {k === "berries" && (<><circle cx={x - 3} cy={y + 9} r="2" fill="#ef4444" /><circle cx={x + 3} cy={y + 8} r="2" fill="#ef4444" /></>)}
        </g>,
      );
    }
  const camp = { x: (3 - 3) * (W / 2) + OX, y: (3 + 3) * (H / 2) + OY };
  return (
    <Chrome label="ALIVE · settlement viewer" right={<span className="font-mono text-[10px] text-lime-400">PPO agent ▸ playing</span>}>
      <div className="grid h-full grid-cols-[1.35fr_1fr]">
        <div className="relative overflow-hidden border-r border-white/5 bg-[#0b1324]">
          <svg viewBox="0 0 300 200" className="absolute inset-0 h-full w-full">
            {tiles}
            {/* huts */}
            {[[-14, 2], [14, 4], [0, 14]].map(([dx, dy], i) => (
              <g key={i} transform={`translate(${camp.x + dx},${camp.y + dy})`}>
                <rect x="-6" y="0" width="12" height="8" fill="#a16207" />
                <polygon points="-8,0 0,-7 8,0" fill="#78350f" />
              </g>
            ))}
            {techDone >= 1 && (
              <g transform={`translate(${camp.x},${camp.y + 9})`}>
                <circle r="6" fill="#f97316" opacity=".35"><animate attributeName="r" values="5;8;5" dur="0.8s" repeatCount="indefinite" /></circle>
                <polygon points="0,-6 3,2 -3,2" fill="#fbbf24"><animate attributeName="opacity" values="1;.6;1" dur=".5s" repeatCount="indefinite" /></polygon>
              </g>
            )}
            {/* settlers walking to resources */}
            {[
              `M${camp.x} ${camp.y + 10} L${camp.x - 70} ${camp.y - 10} L${camp.x} ${camp.y + 10}`,
              `M${camp.x} ${camp.y + 10} L${camp.x + 75} ${camp.y + 15} L${camp.x} ${camp.y + 10}`,
              `M${camp.x} ${camp.y + 10} L${camp.x + 20} ${camp.y - 55} L${camp.x} ${camp.y + 10}`,
            ].map((d, i) => (
              <circle key={i} r="3" fill="#fde68a" stroke="#1f2937" strokeWidth=".8">
                <animateMotion dur={`${4 + i}s`} repeatCount="indefinite" path={d} />
              </circle>
            ))}
          </svg>
          <div className="absolute left-2 top-2 rounded bg-black/60 px-2 py-1 font-mono text-[10px] text-white">Turn {turn + 1} · stable world</div>
          <div className="absolute bottom-2 left-2 rounded bg-black/60 px-2 py-1 font-mono text-[10px] text-lime-300">action ▸ {action}</div>
        </div>
        <div className="flex flex-col gap-2 overflow-hidden p-3 font-mono">
          <div>
            <div className="flex items-baseline justify-between">
              <span className="text-[10px] uppercase tracking-widest text-dim">Population</span>
              <span className="text-lg font-bold text-white">{pop}</span>
            </div>
            <svg viewBox="0 0 120 30" className="h-8 w-full">
              <polyline fill="none" stroke="#84cc16" strokeWidth="1.5" points={history.map((v, i) => `${(i / 29) * 120},${30 - ((v - 36) / 30) * 30}`).join(" ")} />
            </svg>
          </div>
          {([["Food", food, "#ef4444"], ["Wood", wood, "#a16207"], ["Stone", stone, "#9ca3af"]] as const).map(([k, v, c]) => (
            <div key={k} className="text-[10px]">
              <div className="flex justify-between text-muted"><span>{k}</span><span>{Math.round(v)}</span></div>
              <div className="mt-0.5 h-1.5 rounded-full bg-white/5"><div className="h-full rounded-full transition-all duration-200" style={{ width: `${v}%`, background: c }} /></div>
            </div>
          ))}
          <p className="mt-1 text-[10px] uppercase tracking-widest text-dim">Technology</p>
          <div className="grid grid-cols-2 gap-1">
            {TECHS.map((t, i) => (
              <div key={t} className={`relative overflow-hidden rounded-md border px-1.5 py-1 text-[9px] ${i < techDone ? "border-lime-500/50 bg-lime-500/15 text-lime-200" : i === techDone ? "border-amber-400/50 text-amber-200" : "border-white/5 text-dim"}`}>
                {i === techDone && <span className="absolute inset-y-0 left-0 bg-amber-400/15" style={{ width: `${researching * 100}%` }} />}
                <span className="relative">{i < techDone ? "✓ " : i === techDone ? "◔ " : "🔒 "}{t}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Chrome>
  );
}
