"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useMemo, useRef, useState } from "react";
import { profile, socials, hackathon, projects } from "@/data/portfolio";
import { Brand, Icon } from "./Icon";
import { useChat } from "./chat/ChatContext";
import { NAV } from "./Nav";

type Item = { id: string; group: string; label: string; hint?: string; icon: React.ReactNode; run: () => void };

const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [sel, setSel] = useState(0);
  const [toast, setToast] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const { setFloatingOpen } = useChat();

  const items = useMemo<Item[]>(() => {
    const list: Item[] = [
      { id: "home", group: "Navigate", label: "Home", icon: <Icon name="home" />, run: () => go("home") },
      ...NAV.map((n) => ({ id: n.id, group: "Navigate", label: n.label, icon: <Icon name="arrow" />, run: () => go(n.id) })),
      ...projects.map((p) => ({ id: `p-${p.id}`, group: "Projects", label: p.title, hint: p.tagline, icon: <Icon name="code" />, run: () => go(`project-${p.id}`) })),
      { id: "ask", group: "Actions", label: "Ask Aryan's AI", hint: "Chat about his work", icon: <Icon name="sparkles" />, run: () => setFloatingOpen(true) },
      {
        id: "copy", group: "Actions", label: "Copy email", hint: profile.email, icon: <Icon name="copy" />,
        run: () => { navigator.clipboard?.writeText(profile.email); setToast("Email copied"); setTimeout(() => setToast(""), 1800); },
      },
      { id: "deposit", group: "Actions", label: "Try Deposit Shield", hint: "Hackathon-winning app", icon: <Icon name="trophy" />, run: () => window.open(hackathon.link, "_blank") },
      ...socials.filter((s) => s.icon !== "mail").map((s) => ({
        id: s.name, group: "Socials", label: `Open ${s.name}`, icon: <Brand name={s.icon} size={16} color={s.color} />, run: () => window.open(s.href, "_blank"),
      })),
    ];
    if (profile.resumeUrl) list.push({ id: "resume", group: "Actions", label: "Open resume", icon: <Icon name="download" />, run: () => window.open(profile.resumeUrl, "_blank") });
    return list;
  }, [setFloatingOpen]);

  const filtered = items.filter((i) => `${i.label} ${i.hint ?? ""} ${i.group}`.toLowerCase().includes(q.toLowerCase()));

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); setOpen((o) => !o); }
      if (e.key === "Escape") setOpen(false);
    };
    const onOpen = () => setOpen(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener("open-palette", onOpen);
    return () => { window.removeEventListener("keydown", onKey); window.removeEventListener("open-palette", onOpen); };
  }, []);

  useEffect(() => { if (open) { setQ(""); setSel(0); setTimeout(() => input.current?.focus(), 30); } }, [open]);
  useEffect(() => setSel(0), [q]);

  const run = (i?: Item) => { if (!i) return; setOpen(false); setTimeout(i.run, 60); };

  let lastGroup = "";
  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.div className="fixed inset-0 z-[60] flex items-start justify-center bg-black/60 px-4 pt-[14vh] backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(false)}>
            <motion.div
              role="dialog" aria-label="Command palette"
              initial={{ opacity: 0, y: -12, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -12, scale: 0.97 }} transition={{ duration: 0.18 }}
              onClick={(e) => e.stopPropagation()}
              className="glass glow-border w-full max-w-xl overflow-hidden rounded-2xl shadow-2xl"
            >
              <div className="flex items-center gap-3 border-b border-white/5 px-4">
                <Icon name="search" className="text-muted" />
                <input
                  ref={input} value={q} onChange={(e) => setQ(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "ArrowDown") { e.preventDefault(); setSel((s) => Math.min(s + 1, filtered.length - 1)); }
                    if (e.key === "ArrowUp") { e.preventDefault(); setSel((s) => Math.max(s - 1, 0)); }
                    if (e.key === "Enter") run(filtered[sel]);
                  }}
                  placeholder="Type a command or search…"
                  className="h-14 flex-1 bg-transparent text-white placeholder:text-dim focus:outline-none"
                />
                <kbd className="rounded-md bg-white/10 px-1.5 py-0.5 font-mono text-[10px] text-muted">ESC</kbd>
              </div>
              <div className="max-h-[50vh] overflow-y-auto p-2">
                {filtered.length === 0 && <p className="px-3 py-8 text-center text-sm text-dim">No results. Try “projects” or “email”.</p>}
                {filtered.map((it, idx) => {
                  const header = it.group !== lastGroup ? it.group : null;
                  lastGroup = it.group;
                  return (
                    <div key={it.id}>
                      {header && <p className="px-3 pb-1 pt-3 font-mono text-[10px] uppercase tracking-widest text-dim">{header}</p>}
                      <button
                        onMouseEnter={() => setSel(idx)} onClick={() => run(it)}
                        className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition ${sel === idx ? "bg-gradient-to-r from-violet/25 to-cyan/10 text-white" : "text-ink/80"}`}
                      >
                        <span className="text-muted">{it.icon}</span>
                        <span className="flex-1">{it.label}</span>
                        {it.hint && <span className="truncate text-xs text-dim">{it.hint}</span>}
                      </button>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {toast && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="fixed bottom-24 left-1/2 z-[70] -translate-x-1/2 rounded-full bg-white px-4 py-2 text-sm font-medium text-bg">
            <span className="inline-flex items-center gap-2"><Icon name="check" size={15} />{toast}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
