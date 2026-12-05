"use client";

import { useEffect, useState } from "react";
import { Icon } from "./Icon";

export const NAV = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "achievements", label: "Achievements" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    NAV.forEach((n) => { const el = document.getElementById(n.id); if (el) io.observe(el); });
    return () => { window.removeEventListener("scroll", onScroll); io.disconnect(); };
  }, []);

  const openPalette = () => window.dispatchEvent(new Event("open-palette"));

  return (
    <header className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${scrolled ? "border-b border-white/5 bg-bg/70 backdrop-blur-xl" : ""}`}>
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <a href="#home" className="flex items-center gap-2.5 font-display font-bold text-white">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-violet to-cyan text-sm text-bg">AD</span>
          <span className="hidden sm:inline">Aryan Dandwekar</span>
        </a>
        <div className="hidden items-center gap-1 md:flex">
          {NAV.map((n) => (
            <a key={n.id} href={`#${n.id}`} className={`relative rounded-full px-3.5 py-2 text-sm transition ${active === n.id ? "text-white" : "text-muted hover:text-white"}`}>
              {active === n.id && <span className="absolute inset-0 -z-10 rounded-full bg-white/[0.06] ring-1 ring-white/10" />}
              {n.label}
            </a>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <button onClick={openPalette} className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] py-1.5 pl-3 pr-2 text-sm text-muted transition hover:border-violet/50 hover:text-white">
            <Icon name="search" size={15} />
            <span className="hidden lg:inline">Search</span>
            <kbd className="rounded-md bg-white/10 px-1.5 py-0.5 font-mono text-[10px]">Ctrl K</kbd>
          </button>
          <button onClick={() => setOpen(!open)} aria-label="Menu" className="rounded-lg p-2 text-muted md:hidden">
            <Icon name={open ? "x" : "layers"} size={20} />
          </button>
        </div>
      </nav>
      {open && (
        <div className="border-t border-white/5 bg-bg/95 px-6 pb-4 backdrop-blur-xl md:hidden">
          {NAV.map((n) => (
            <a key={n.id} href={`#${n.id}`} onClick={() => setOpen(false)} className="block py-2.5 text-muted hover:text-white">
              {n.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
