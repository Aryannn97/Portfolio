"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "../Icon";
import { SUGGESTIONS, useChat } from "./ChatContext";

/** Renders **bold** and links in replies without pulling in a markdown library. */
function RichText({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*|https?:\/\/[^\s)]+)/g);
  return (
    <>
      {parts.map((p, i) =>
        p.startsWith("**") ? (
          <strong key={i} className="font-semibold text-white">{p.slice(2, -2)}</strong>
        ) : /^https?:\/\//.test(p) ? (
          <a key={i} href={p} target="_blank" rel="noreferrer" className="text-cyan underline underline-offset-2">{p.replace(/^https?:\/\/(www\.)?/, "")}</a>
        ) : (
          <span key={i}>{p}</span>
        ),
      )}
    </>
  );
}

export function ChatPanel({ compact = false, onClose }: { compact?: boolean; onClose?: () => void }) {
  const { messages, loading, send } = useChat();
  const [input, setInput] = useState("");
  const scroller = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scroller.current?.scrollTo({ top: scroller.current.scrollHeight, behavior: "smooth" });
  }, [messages, loading]);

  const submit = (t: string) => {
    if (!t.trim()) return;
    send(t);
    setInput("");
  };

  return (
    <div className={`glass glow-border flex flex-col overflow-hidden rounded-2xl shadow-2xl shadow-violet/10 ${compact ? "h-[480px]" : "h-[430px]"}`}>
      <div className="flex items-center justify-between border-b border-white/5 px-4 py-3">
        <div className="flex items-center gap-3">
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
          </span>
          <div>
            <p className="text-sm font-semibold text-white">
              Ask Aryan&apos;s AI <span className="ml-1 rounded bg-violet/20 px-1.5 py-0.5 font-mono text-[10px] text-violet-300">RAG</span>
            </p>
            <p className="text-[11px] text-dim">Grounded in his experience, projects and skills</p>
          </div>
        </div>
        {onClose && (
          <button onClick={onClose} aria-label="Close chat" className="rounded-lg p-1.5 text-muted hover:bg-white/5 hover:text-white">
            <Icon name="x" />
          </button>
        )}
      </div>

      <div ref={scroller} className="flex-1 space-y-3 overflow-y-auto px-4 py-4 text-sm" aria-live="polite">
        <div className="max-w-[88%] rounded-2xl rounded-tl-sm bg-white/5 px-3.5 py-2.5 text-ink/90">
          Hi! I&apos;m an AI trained on Aryan&apos;s background. Ask me about his work, projects or skills.
        </div>
        {messages.length === 0 && (
          <div className="flex flex-wrap gap-2 pt-1">
            {SUGGESTIONS.map((s) => (
              <button key={s} onClick={() => submit(s)} className="rounded-full border border-violet/30 bg-violet/10 px-3 py-1.5 text-left text-xs text-violet-200 transition hover:border-cyan/50 hover:text-white">
                {s}
              </button>
            ))}
          </div>
        )}
        {messages.map((m, i) =>
          m.role === "user" ? (
            <div key={i} className="ml-auto max-w-[85%] rounded-2xl rounded-tr-sm bg-gradient-to-r from-violet to-cyan/80 px-3.5 py-2.5 text-white">
              {m.content}
            </div>
          ) : (
            <div key={i} className="max-w-[90%] whitespace-pre-line rounded-2xl rounded-tl-sm bg-white/5 px-3.5 py-2.5 leading-relaxed text-ink/90">
              <RichText text={m.content} />
            </div>
          ),
        )}
        {loading && (
          <div className="flex w-16 items-center justify-center gap-1 rounded-2xl rounded-tl-sm bg-white/5 py-3">
            {[0, 1, 2].map((i) => (
              <span key={i} className="h-1.5 w-1.5 rounded-full bg-cyan" style={{ animation: `pulse-dot 1s ${i * 0.15}s infinite` }} />
            ))}
          </div>
        )}
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          submit(input);
        }}
        className="flex items-center gap-2 border-t border-white/5 p-3"
      >
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="What has Aryan built with LLMs?"
          maxLength={500}
          aria-label="Ask a question about Aryan"
          className="flex-1 rounded-xl border border-white/10 bg-black/30 px-3.5 py-2.5 text-sm text-white placeholder:text-dim focus:border-cyan/50 focus:outline-none"
        />
        <button
          type="submit"
          disabled={loading}
          aria-label="Send"
          className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-violet to-cyan text-white transition hover:scale-105 disabled:opacity-50"
        >
          <Icon name="send" size={17} />
        </button>
      </form>
    </div>
  );
}
