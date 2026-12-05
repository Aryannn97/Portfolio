"use client";

import { useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { profile, hackathon } from "@/data/portfolio";
import { ParticlesBg } from "./ParticlesBg";
import { Waveform } from "./Waveform";
import { TypingRoles } from "./TypingRoles";
import { ChatPanel } from "../chat/ChatPanel";
import { useChat } from "../chat/ChatContext";
import { Icon } from "../Icon";
import { SocialTiles } from "../ui";

const NeuralOrb = dynamic(() => import("./NeuralOrb").then((m) => m.NeuralOrb), { ssr: false });

const fade = (d: number) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay: d, ease: [0.22, 1, 0.36, 1] as const },
});

export function Hero() {
  const { setHeroVisible } = useChat();
  const chatRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setHeroVisible(e.isIntersecting), { threshold: 0.15 });
    if (chatRef.current) io.observe(chatRef.current);
    return () => io.disconnect();
  }, [setHeroVisible]);

  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden pb-28 pt-28">
      <div className="grid-bg pointer-events-none absolute inset-0" />
      <ParticlesBg />
      <div className="pointer-events-none absolute -left-40 top-20 h-[420px] w-[420px] rounded-full bg-violet/20 blur-[120px]" />
      <div className="pointer-events-none absolute -right-20 bottom-10 h-[380px] w-[380px] rounded-full bg-cyan/10 blur-[120px]" />

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-14 px-6 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <motion.a
            {...fade(0)}
            href="#achievements"
            className="shine group mb-8 inline-flex items-center gap-3 rounded-full border border-amber-400/40 bg-gradient-to-r from-amber-500/15 to-yellow-300/5 py-1.5 pl-1.5 pr-4 text-sm text-amber-100 transition hover:border-amber-300"
          >
            <span className="grid h-7 w-7 place-items-center rounded-full bg-gradient-to-br from-amber-300 to-amber-600 text-[#1a1203]">
              <Icon name="trophy" size={15} />
            </span>
            <span>
              <b className="font-semibold">Winner</b>, Google AI Studio Track · Berkeley × DeepMind Hackathon
            </span>
            <Icon name="arrow" size={14} className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </motion.a>

          <motion.p {...fade(0.1)} className="mb-2 font-mono text-sm text-muted">Hi, I am</motion.p>
          <motion.h1 {...fade(0.15)} className="font-display text-5xl font-bold leading-[1.02] tracking-tight text-white sm:text-6xl lg:text-7xl">
            Aryan <span className="grad-text">Dandwekar</span>
          </motion.h1>
          <motion.div {...fade(0.25)} className="mt-5 h-8 text-xl sm:text-2xl">
            <TypingRoles roles={profile.roles} />
          </motion.div>
          <motion.p {...fade(0.35)} className="mt-6 max-w-xl text-lg leading-relaxed text-ink/85">{profile.headline}</motion.p>
          <motion.p {...fade(0.4)} className="mt-3 max-w-xl text-muted">{profile.subline}</motion.p>

          <motion.div {...fade(0.5)} className="mt-9 flex flex-wrap items-center gap-4">
            <SocialTiles />
            <a href="#projects" className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-bg transition hover:scale-[1.03] hover:shadow-[0_8px_30px_-6px_rgba(255,255,255,.5)]">
              View my work <Icon name="arrow" size={15} />
            </a>
            {profile.resumeUrl && (
              <a href={profile.resumeUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-sm font-semibold text-white transition hover:border-cyan/60">
                Resume <Icon name="download" size={15} />
              </a>
            )}
          </motion.div>
          <motion.p {...fade(0.6)} className="mt-6 hidden items-center gap-2 text-xs text-dim md:flex">
            Press
            <kbd className="rounded-md border border-white/10 bg-white/5 px-1.5 py-0.5 font-mono text-[11px] text-muted">Ctrl</kbd>
            <kbd className="rounded-md border border-white/10 bg-white/5 px-1.5 py-0.5 font-mono text-[11px] text-muted">K</kbd>
            to jump anywhere
          </motion.p>
        </div>

        <motion.div {...fade(0.3)} className="relative mx-auto w-full max-w-[460px] pt-28 lg:pt-32">
          <NeuralOrb className="pointer-events-none absolute left-1/2 top-[-40px] h-[440px] w-[440px] -translate-x-1/2 sm:h-[520px] sm:w-[520px] sm:top-[-80px]" />
          <div ref={chatRef} className="relative">
            <ChatPanel />
          </div>
        </motion.div>
      </div>

      <div className="absolute inset-x-0 bottom-6">
        <Waveform className="mx-auto h-14 w-full max-w-7xl px-6" />
        <a href="#about" className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10 bg-bg/80 px-3 py-1 font-mono text-[11px] text-muted backdrop-blur transition hover:text-white">
          scroll ↓
        </a>
      </div>
      <span className="sr-only">{hackathon.title}</span>
    </section>
  );
}
