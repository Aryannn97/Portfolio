"use client";

import { createContext, useCallback, useContext, useState, type ReactNode } from "react";

export type ChatMsg = { role: "user" | "assistant"; content: string };

type Ctx = {
  messages: ChatMsg[];
  loading: boolean;
  send: (text: string) => Promise<void>;
  floatingOpen: boolean;
  setFloatingOpen: (v: boolean) => void;
  heroVisible: boolean;
  setHeroVisible: (v: boolean) => void;
};

const ChatCtx = createContext<Ctx | null>(null);

export const SUGGESTIONS = [
  "What did Aryan build at Syntiant?",
  "Tell me about the hackathon win",
  "How does MedAgent reduce hallucinations?",
  "What's his tech stack?",
];

export function ChatProvider({ children }: { children: ReactNode }) {
  const [messages, setMessages] = useState<ChatMsg[]>([]);
  const [loading, setLoading] = useState(false);
  const [floatingOpen, setFloatingOpen] = useState(false);
  const [heroVisible, setHeroVisible] = useState(true);

  const send = useCallback(
    async (text: string) => {
      const q = text.trim();
      if (!q || loading) return;
      const next = [...messages, { role: "user" as const, content: q }];
      setMessages(next);
      setLoading(true);
      try {
        const res = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ messages: next }),
        });
        const data = await res.json();
        setMessages([...next, { role: "assistant", content: data.reply ?? "Sorry, something went wrong. Try again?" }]);
      } catch {
        setMessages([...next, { role: "assistant", content: "I couldn't connect just now. You can email Aryan at aryan.dandwekar2@gmail.com." }]);
      } finally {
        setLoading(false);
      }
    },
    [messages, loading],
  );

  return (
    <ChatCtx.Provider value={{ messages, loading, send, floatingOpen, setFloatingOpen, heroVisible, setHeroVisible }}>
      {children}
    </ChatCtx.Provider>
  );
}

export function useChat() {
  const c = useContext(ChatCtx);
  if (!c) throw new Error("useChat must be used inside ChatProvider");
  return c;
}
