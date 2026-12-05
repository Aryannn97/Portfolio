"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Icon } from "../Icon";
import { ChatPanel } from "./ChatPanel";
import { useChat } from "./ChatContext";

/** Chat bubble that appears once the hero chat scrolls out of view. */
export function FloatingChat() {
  const { floatingOpen, setFloatingOpen, heroVisible } = useChat();
  const show = !heroVisible || floatingOpen;

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      <AnimatePresence>
        {floatingOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.25 }}
            className="w-[min(380px,calc(100vw-2.5rem))]"
          >
            <ChatPanel compact onClose={() => setFloatingOpen(false)} />
          </motion.div>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {show && (
          <motion.button
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.6 }}
            onClick={() => setFloatingOpen(!floatingOpen)}
            aria-label={floatingOpen ? "Close chat" : "Ask Aryan's AI"}
            className="group flex items-center gap-2 rounded-full bg-gradient-to-r from-violet to-cyan py-3 pl-4 pr-5 font-medium text-white shadow-[0_10px_40px_-8px_rgba(139,92,246,.8)] transition hover:scale-105"
          >
            <Icon name={floatingOpen ? "x" : "chat"} size={20} />
            <span className="text-sm">{floatingOpen ? "Close" : "Ask my AI"}</span>
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
