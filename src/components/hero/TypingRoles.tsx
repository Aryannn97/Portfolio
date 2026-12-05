"use client";

import { useEffect, useState } from "react";

export function TypingRoles({ roles }: { roles: string[] }) {
  const [i, setI] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const full = roles[i % roles.length];
    const done = !deleting && text === full;
    const empty = deleting && text === "";
    const delay = done ? 1600 : empty ? 300 : deleting ? 35 : 70;
    const id = setTimeout(() => {
      if (done) setDeleting(true);
      else if (empty) { setDeleting(false); setI((x) => x + 1); }
      else setText(deleting ? full.slice(0, text.length - 1) : full.slice(0, text.length + 1));
    }, delay);
    return () => clearTimeout(id);
  }, [text, deleting, i, roles]);

  return (
    <span className="font-mono">
      <span className="text-dim">&gt; </span>
      <span className="grad-text">{text}</span>
      <span className="caret" aria-hidden="true" />
      <span className="sr-only">{roles.join(", ")}</span>
    </span>
  );
}
