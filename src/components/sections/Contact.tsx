"use client";

import { useState } from "react";
import { profile, socials } from "@/data/portfolio";
import { Brand, Icon } from "../Icon";
import { Reveal, SectionHead } from "../ui";

const WEB3FORMS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;

type Verdict = { ok: true; kind: "company" | "personal"; domain: string } | { ok: false; message: string };

async function verifyEmail(email: string): Promise<Verdict> {
  try {
    const res = await fetch("/api/check-email", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ email }) });
    return await res.json();
  } catch {
    // If the checker itself is unreachable, don't block a real visitor.
    return { ok: true, kind: "personal", domain: email.split("@")[1] ?? "" };
  }
}

export function Contact() {
  const [status, setStatus] = useState<"idle" | "checking" | "sending" | "sent" | "error">("idle");
  const [copied, setCopied] = useState(false);
  const [emailError, setEmailError] = useState("");

  async function onEmailBlur(e: React.FocusEvent<HTMLInputElement>) {
    const v = e.currentTarget.value.trim();
    if (!v) return setEmailError("");
    const verdict = await verifyEmail(v);
    setEmailError(verdict.ok ? "" : verdict.message);
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    // Hidden bot trap: real people never see or tick this box.
    if (data.get("botcheck")) { setStatus("sent"); form.reset(); return; }

    setStatus("checking");
    const verdict = await verifyEmail(String(data.get("email") ?? ""));
    if (!verdict.ok) { setEmailError(verdict.message); setStatus("idle"); return; }
    setEmailError("");
    const name = String(data.get("name") ?? "").trim();
    const subject = verdict.kind === "company"
      ? `[Company · ${verdict.domain}] Message from ${name}`
      : `[Personal] Message from ${name}`;

    if (!WEB3FORMS_KEY) {
      // No form key configured yet: open the visitor's email app with the message pre-filled.
      const body = `${data.get("message")}\n\n— ${data.get("name")} (${data.get("email")})`;
      window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      return;
    }
    setStatus("sending");
    data.append("access_key", WEB3FORMS_KEY);
    data.append("subject", subject);
    data.append("from_name", "Portfolio contact form");
    try {
      const res = await fetch("https://api.web3forms.com/submit", { method: "POST", body: data });
      const json = await res.json();
      if (json.success) { setStatus("sent"); form.reset(); } else setStatus("error");
    } catch {
      setStatus("error");
    }
  }

  const input = "w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-white placeholder:text-dim focus:border-cyan/50 focus:outline-none";

  return (
    <section id="contact" className="relative mx-auto max-w-7xl px-6 py-28">
      <div className="pointer-events-none absolute left-1/2 top-1/3 h-80 w-[600px] -translate-x-1/2 rounded-full bg-violet/15 blur-[120px]" />
      <SectionHead eyebrow="Contact" title="Let's build something" accent="together" sub="Questions, collaborations or just want to talk AI? My inbox is open." />
      <div className="relative grid gap-8 lg:grid-cols-[1fr_1.2fr]">
        <Reveal className="space-y-4">
          <button
            onClick={() => { navigator.clipboard?.writeText(profile.email); setCopied(true); setTimeout(() => setCopied(false), 1800); }}
            className="card group flex w-full items-center gap-4 rounded-2xl p-5 text-left transition hover:border-cyan/40"
          >
            <span className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-violet to-cyan text-bg"><Icon name="mail" size={22} /></span>
            <span className="flex-1">
              <span className="block text-sm text-muted">Email me</span>
              <span className="block font-medium text-white">{profile.email}</span>
            </span>
            <span className="text-xs text-dim group-hover:text-cyan">{copied ? "Copied ✓" : "Click to copy"}</span>
          </button>
          {socials.filter((s) => s.icon !== "mail").map((s) => (
            <a key={s.name} href={s.href} target="_blank" rel="noreferrer" className="card group flex items-center gap-4 rounded-2xl p-5 transition hover:border-white/20">
              <span className="grid h-12 w-12 place-items-center rounded-xl" style={{ background: s.icon === "instagram" ? "linear-gradient(45deg,#F58529,#DD2A7B 50%,#8134AF 75%,#515BD4)" : s.icon === "github" ? "#1f2937" : s.color }}>
                <Brand name={s.icon} size={22} color="#fff" />
              </span>
              <span className="flex-1">
                <span className="block text-sm text-muted">{s.name}</span>
                <span className="block font-medium text-white">{s.href.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")}</span>
              </span>
              <Icon name="arrow" className="text-dim transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
            </a>
          ))}
        </Reveal>

        <Reveal delay={0.1}>
          <form onSubmit={onSubmit} className="glass glow-border space-y-4 rounded-3xl p-6 sm:p-8">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="mb-1.5 block text-sm text-muted">Name</span>
                <input name="name" required placeholder="Jane Doe" className={input} />
              </label>
              <label className="block">
                <span className="mb-1.5 block text-sm text-muted">Email</span>
                <input name="email" type="email" required placeholder="jane@company.com" onBlur={onEmailBlur} onChange={() => emailError && setEmailError("")} aria-invalid={!!emailError} className={`${input} ${emailError ? "border-red-400/60" : ""}`} />
              </label>
            </div>
            {emailError && <p role="alert" className="-mt-2 flex items-start gap-1.5 text-sm text-red-400">⚠ {emailError}</p>}
            <label className="block">
              <span className="mb-1.5 block text-sm text-muted">Message</span>
              <textarea name="message" required rows={6} placeholder="Hi Aryan, I'd love to chat about…" className={`${input} resize-none`} />
            </label>
            <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" />
            <button disabled={status === "sending" || status === "checking"} className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet to-cyan py-3.5 font-semibold text-white transition hover:shadow-[0_10px_40px_-10px_rgba(139,92,246,.9)] disabled:opacity-60">
              {status === "checking" ? "Checking email…" : status === "sending" ? "Sending…" : status === "sent" ? "Message sent ✓" : <>Send message <Icon name="send" size={17} /></>}
            </button>
            {status === "error" && <p className="text-sm text-red-400">Couldn&apos;t send. Please email me directly instead.</p>}
            {status === "sent" && <p className="text-sm text-emerald-400">Thanks! I&apos;ll get back to you soon.</p>}
          </form>
        </Reveal>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-white/5">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-6 py-8 text-sm text-dim sm:flex-row">
        <p>© {new Date().getFullYear()} {profile.name}.</p>
        <p className="flex items-center gap-2">
          Press <kbd className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[11px]">Ctrl K</kbd> to explore
        </p>
      </div>
    </footer>
  );
}
