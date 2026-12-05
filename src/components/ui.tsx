"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { socials } from "@/data/portfolio";
import { Brand } from "./Icon";

export function Reveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function SectionHead({ eyebrow, title, accent, sub }: { eyebrow: string; title: string; accent?: string; sub?: string }) {
  return (
    <Reveal className="mb-12">
      <p className="mb-3 font-mono text-xs uppercase tracking-[0.25em] text-cyan">{eyebrow}</p>
      <h2 className="font-display text-4xl font-bold leading-tight text-white md:text-5xl">
        {title} {accent && <span className="grad-text">{accent}</span>}
      </h2>
      {sub && <p className="mt-4 max-w-2xl text-muted">{sub}</p>}
    </Reveal>
  );
}

const tileBg: Record<string, string> = {
  linkedin: "#0A66C2",
  github: "#1f2937",
  instagram: "linear-gradient(45deg,#F58529,#DD2A7B 50%,#8134AF 75%,#515BD4)",
  mail: "linear-gradient(135deg,#8B5CF6,#22D3EE)",
};

/** Eshan-style colored brand tiles. */
export function SocialTiles({ size = 40 }: { size?: number }) {
  return (
    <div className="flex items-center gap-3">
      {socials.map((s) => (
        <a
          key={s.name}
          href={s.href}
          target={s.icon === "mail" ? undefined : "_blank"}
          rel="noreferrer"
          aria-label={s.name}
          title={s.name}
          className="group grid place-items-center rounded-xl transition duration-300 hover:-translate-y-1 hover:shadow-[0_10px_30px_-8px_rgba(139,92,246,.7)]"
          style={{ width: size, height: size, background: tileBg[s.icon] }}
        >
          {s.icon === "mail" ? (
            <svg width={size * 0.5} height={size * 0.5} viewBox="0 0 24 24" fill="none" stroke="#0A0E1A" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg>
          ) : (
            <Brand name={s.icon} size={size * 0.5} color="#fff" />
          )}
        </a>
      ))}
    </div>
  );
}

export function Tag({ children, color }: { children: ReactNode; color?: string }) {
  return (
    <span
      className="rounded-full border px-2.5 py-1 font-mono text-[11px] text-ink/80"
      style={{ borderColor: color ? `${color}55` : "rgba(148,163,184,.18)", background: color ? `${color}12` : "rgba(255,255,255,.03)" }}
    >
      {children}
    </span>
  );
}
