"use client";

import { useEffect, useState } from "react";

/* Each visual is a small animated "product screen" designed around the project's description. */

function Frame({ label, accent, children, right }: { label: string; accent: string; children: React.ReactNode; right?: React.ReactNode }) {
  return (
    <div className="relative h-full overflow-hidden rounded-2xl border border-white/10 bg-[#070a14] shadow-2xl">
      <div className="flex items-center justify-between border-b border-white/5 bg-white/[0.02] px-4 py-2.5">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
          <span className="ml-3 font-mono text-[11px] text-dim">{label}</span>
        </div>
        {right ?? <span className="h-1.5 w-1.5 rounded-full" style={{ background: accent, animation: "pulse-dot 1.4s infinite" }} />}
      </div>
      <div className="relative h-[calc(100%-41px)]">{children}</div>
    </div>
  );
}

function useClock() {
  const [t, setT] = useState("09:42:17");
  useEffect(() => {
    let s = 9 * 3600 + 42 * 60 + 17;
    const id = setInterval(() => {
      s++;
      const p = (n: number) => String(n).padStart(2, "0");
      setT(`${p(Math.floor(s / 3600) % 24)}:${p(Math.floor(s / 60) % 60)}:${p(s % 60)}`);
    }, 1000);
    return () => clearInterval(id);
  }, []);
  return t;
}

/* ───────────── Deposit Shield: AI damage inspection ───────────── */
export function DepositVisual() {
  const clock = useClock();
  const finds = [
    { x: "18%", y: "30%", w: "22%", h: "18%", label: "Scratch · Wall", cost: "$45", d: 0 },
    { x: "56%", y: "58%", w: "26%", h: "20%", label: "Stain · Carpet", cost: "$120", d: 1.3 },
    { x: "62%", y: "16%", w: "16%", h: "26%", label: "Crack · Window", cost: "$80", d: 2.6 },
  ];
  return (
    <Frame label="deposit-shield · move-in inspection" accent="#F59E0B" right={<span className="font-mono text-[10px] text-amber-300">Gemini · live</span>}>
      <div className="grid h-full grid-cols-[1.5fr_1fr]">
        <div className="relative overflow-hidden border-r border-white/5">
          {/* stylised room */}
          <svg viewBox="0 0 300 220" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice">
            <rect width="300" height="220" fill="#151a2c" />
            <polygon points="0,150 300,150 300,220 0,220" fill="#1c2238" />
            <rect x="180" y="30" width="60" height="70" rx="3" fill="#20304d" stroke="#2c3e63" />
            <line x1="210" y1="30" x2="210" y2="100" stroke="#2c3e63" />
            <rect x="30" y="110" width="110" height="40" rx="3" fill="#232a44" />
            <path d="M60 70 q10 6 22 2 t20 4" stroke="#3a4566" strokeWidth="2" fill="none" />
            <path d="M190 45 l8 14 l-5 10 l9 12" stroke="#5a6b94" strokeWidth="1.5" fill="none" />
            <ellipse cx="205" cy="178" rx="30" ry="10" fill="#2a2440" />
          </svg>
          {/* scan line */}
          <div className="absolute inset-x-0 h-12 bg-gradient-to-b from-transparent via-amber-400/25 to-transparent" style={{ animation: "scan 4s ease-in-out infinite" }} />
          {finds.map((f) => (
            <div key={f.label} className="absolute rounded-md border-2 border-amber-400" style={{ left: f.x, top: f.y, width: f.w, height: f.h, animation: `pop 4s ease-in-out ${f.d}s infinite`, opacity: 0 }}>
              <span className="absolute -top-5 left-[-2px] whitespace-nowrap rounded bg-amber-400 px-1.5 py-0.5 font-mono text-[9px] font-bold text-[#1a1203]">{f.label}</span>
            </div>
          ))}
          <div className="absolute left-3 top-3 flex items-center gap-1.5 rounded bg-black/60 px-2 py-1 font-mono text-[10px] text-white">
            <span className="h-2 w-2 rounded-full bg-red-500" style={{ animation: "rec 1s steps(1) infinite" }} /> REC · {clock}
          </div>
          <div className="absolute bottom-3 left-3 rounded bg-black/60 px-2 py-1 font-mono text-[10px] text-amber-200">Living room · frame 0412</div>
        </div>
        <div className="flex flex-col gap-2 p-3">
          <p className="font-mono text-[10px] uppercase tracking-widest text-dim">Evidence log</p>
          {finds.map((f, i) => (
            <div key={f.label} className="rounded-lg border border-white/5 bg-white/[0.03] p-2" style={{ animation: `pop 4s ease-in-out ${f.d + 0.2}s infinite`, opacity: 0 }}>
              <div className="flex justify-between text-[11px] text-white"><span>{f.label}</span><span className="text-amber-300">{f.cost}</span></div>
              <p className="font-mono text-[9px] text-dim">#{i + 1} · timestamped · pre-existing</p>
            </div>
          ))}
          <div className="mt-auto rounded-lg bg-gradient-to-r from-amber-500/20 to-amber-300/5 p-2 text-[11px] text-amber-100">
            ✓ Dispute letter drafted
            <p className="font-mono text-[9px] text-amber-200/60">$245 protected</p>
          </div>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── NIDS: traffic classifier ───────────── */
const FLOWS = [
  ["10.0.4.12:443", "BENIGN", "#22c55e"],
  ["172.16.0.9:80", "DoS", "#ef4444"],
  ["10.0.1.77:22", "BENIGN", "#22c55e"],
  ["192.168.3.4:53", "Reconnaissance", "#f59e0b"],
  ["10.0.9.31:8080", "Exploits", "#ef4444"],
  ["10.0.2.18:443", "BENIGN", "#22c55e"],
  ["172.16.5.2:21", "Fuzzers", "#f59e0b"],
  ["10.0.6.40:443", "BENIGN", "#22c55e"],
  ["192.168.1.9:445", "Backdoor", "#ef4444"],
  ["10.0.3.55:80", "BENIGN", "#22c55e"],
];
export function NidsVisual() {
  return (
    <Frame label="nids · NF-UNSW-NB15-v3 · random forest" accent="#10B981">
      <div className="grid h-full grid-cols-[1fr_1.3fr]">
        <div className="relative grid place-items-center border-r border-white/5">
          <div className="relative h-40 w-40 rounded-full border border-emerald-500/30">
            <div className="absolute inset-4 rounded-full border border-emerald-500/20" />
            <div className="absolute inset-10 rounded-full border border-emerald-500/20" />
            <div className="absolute inset-0 rounded-full bg-[conic-gradient(from_0deg,rgba(16,185,129,.45),transparent_25%)]" style={{ animation: "radar 3s linear infinite" }} />
            {[[20, 30, "#ef4444"], [70, 20, "#22c55e"], [60, 70, "#22c55e"], [30, 65, "#f59e0b"], [80, 55, "#22c55e"], [45, 45, "#ef4444"]].map(([x, y, c], i) => (
              <span key={i} className="absolute h-2 w-2 rounded-full" style={{ left: `${x}%`, top: `${y}%`, background: c as string, boxShadow: `0 0 10px ${c}`, animation: `pulse-dot 1.6s ${i * 0.3}s infinite` }} />
            ))}
          </div>
          <div className="absolute bottom-3 inset-x-3 grid grid-cols-3 gap-1 text-center font-mono">
            {[["97.74%", "acc"], ["97.73%", "F1"], ["0.20%", "FAR"]].map(([v, k]) => (
              <div key={k} className="rounded-md bg-emerald-500/10 py-1">
                <p className="text-[11px] font-bold text-emerald-300">{v}</p>
                <p className="text-[8px] uppercase text-dim">{k}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="relative overflow-hidden p-3 font-mono text-[10px]">
          <p className="mb-2 uppercase tracking-widest text-dim">Flow classifications</p>
          <div className="relative h-[calc(100%-22px)] overflow-hidden">
            <div style={{ animation: "drift-up 10s linear infinite" }}>
              {[...FLOWS, ...FLOWS].map(([ip, cls, c], i) => (
                <div key={i} className="mb-1.5 flex items-center justify-between rounded-md border border-white/5 bg-white/[0.02] px-2 py-1.5">
                  <span className="text-muted">{ip}</span>
                  <span className="rounded px-1.5 py-0.5 font-bold" style={{ color: c, background: `${c}1a` }}>{cls}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Frame>
  );
}
