import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MessageCircle, X, Send } from "lucide-react";
import { BRAND } from "@/lib/site-data";

type Msg = { role: "bot" | "user"; text: string };

const scripted: Record<string, string> = {
  packages: "We have three tiers — Starter Author ($1,499), Professional Publishing ($3,999) and Bestseller Suite ($8,999). Would you like a personalised quote?",
  pricing: "Packages start at $1,499. Every quote is tailored — share your word count and we'll build one for you.",
  timeline: "Most books ship in 8–16 weeks depending on editing depth. Bestseller Suite adds a 4–6 week launch runway.",
  amazon: "Yes — Amazon KDP is included in every package, alongside Barnes & Noble, IngramSpark and 40+ global retailers.",
};

function respond(text: string): string {
  const t = text.toLowerCase();
  for (const k in scripted) if (t.includes(k)) return scripted[k];
  return "Great question — a consultant will follow up shortly. Meanwhile, our free consultation form is the fastest way to get a tailored plan.";
}

export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Msg[]>([
    { role: "bot", text: `Hi, I'm Ada from ${BRAND.name}. Ask me about packages, timelines or publishing platforms.` },
  ]);

  const send = () => {
    const q = input.trim();
    if (!q) return;
    setMessages((m) => [...m, { role: "user", text: q }, { role: "bot", text: respond(q) }]);
    setInput("");
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.96 }}
            className="mb-4 w-[340px] max-w-[calc(100vw-3rem)] rounded-2xl border border-border bg-white shadow-elegant overflow-hidden"
            style={{ boxShadow: "var(--shadow-elegant)" }}
          >
            <div className="bg-ink text-white px-5 py-4 flex items-center justify-between">
              <div>
                <div className="font-serif text-base">Talk to a Publisher</div>
                <div className="text-[11px] uppercase tracking-[0.2em] text-teal-soft">Usually replies in minutes</div>
              </div>
              <button onClick={() => setOpen(false)} aria-label="Close"><X className="h-4 w-4" /></button>
            </div>
            <div className="max-h-80 overflow-y-auto p-4 space-y-3">
              {messages.map((m, i) => (
                <div
                  key={i}
                  className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                    m.role === "user"
                      ? "ml-auto bg-teal text-white"
                      : "bg-muted text-ink"
                  }`}
                >
                  {m.text}
                </div>
              ))}
            </div>
            <div className="border-t border-border p-3 flex gap-2">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && send()}
                placeholder="Ask about packages, timelines…"
                className="flex-1 rounded-full border border-input bg-white px-4 py-2 text-sm focus:outline-none focus:border-teal"
              />
              <button
                onClick={send}
                aria-label="Send"
                className="h-10 w-10 rounded-full bg-teal text-white flex items-center justify-center hover:bg-teal-deep"
              >
                <Send className="h-4 w-4" />
              </button>
            </div>
            <a
              href={`https://wa.me/${BRAND.whatsapp.replace(/[^0-9]/g, "")}`}
              target="_blank"
              rel="noreferrer"
              className="block bg-teal-soft text-teal-deep text-center text-xs font-semibold py-2 hover:bg-teal hover:text-white transition-colors"
            >
              Continue on WhatsApp →
            </a>
          </motion.div>
        )}
      </AnimatePresence>
      <button
        onClick={() => setOpen((v) => !v)}
        className="h-14 w-14 rounded-full bg-teal text-white shadow-teal flex items-center justify-center hover:bg-teal-deep animate-teal-glow"
        aria-label="Open chat"
      >
        {open ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
      </button>
    </div>
  );
}
