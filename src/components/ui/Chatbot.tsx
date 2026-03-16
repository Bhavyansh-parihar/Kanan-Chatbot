"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { X, ArrowUp } from "lucide-react";

interface Message {
  role: "user" | "model";
  parts: { text: string }[];
}

const starters = [
  "How do I apply to UK universities?",
  "What IELTS score do I need?",
  "Tell me about student visas",
  "Are there scholarships for Indian students?",
];

export default function Chatbot({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const prefersReducedMotion = useReducedMotion();
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 400);
    }
  }, [isOpen]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const sendMessage = async (text: string) => {
    if (!text.trim() || loading) return;

    const userMsg: Message = { role: "user", parts: [{ text: text.trim() }] };
    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: newMessages }),
      });

      const data = await res.json();
      const replyText =
        data.reply ||
        data.error ||
        "Sorry, something went wrong. Please try again.";

      setMessages((prev) => [
        ...prev,
        { role: "model", parts: [{ text: replyText }] },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "model",
          parts: [
            {
              text: "Connection error. Please check your internet and try again.",
            },
          ],
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={
            prefersReducedMotion ? { opacity: 0 } : { y: "100%", opacity: 0 }
          }
          animate={
            prefersReducedMotion ? { opacity: 1 } : { y: 0, opacity: 1 }
          }
          exit={
            prefersReducedMotion ? { opacity: 0 } : { y: "100%", opacity: 0 }
          }
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="fixed bottom-24 right-4 md:right-6 z-50 w-[calc(100vw-32px)] md:w-[380px] h-[520px] bg-[var(--navy)] rounded-2xl border border-white/10 shadow-2xl shadow-black/40 flex flex-col overflow-hidden"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-5 py-4 bg-[var(--navy)] border-b border-white/10">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-[var(--gold)]/20 flex items-center justify-center">
                <span className="text-[14px]">🎓</span>
              </div>
              <div>
                <h3 className="font-sans text-[14px] font-bold text-white">
                  KANAN AI Advisor
                </h3>
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-green-400" />
                  <span className="font-sans text-[11px] text-white/50">
                    Online
                  </span>
                </div>
              </div>
            </div>
            <button
              onClick={onClose}
              aria-label="Close chat"
              className="w-8 h-8 rounded-full hover:bg-white/10 flex items-center justify-center text-white/60 hover:text-white transition-colors"
            >
              <X size={18} />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 chat-scrollbar">
            {messages.length === 0 && !loading && (
              <div className="space-y-4">
                <div className="bg-[var(--slate)] rounded-tr-2xl rounded-br-2xl rounded-bl-2xl p-4 max-w-[85%]">
                  <p className="font-sans text-[14px] text-white/90">
                    Hi! I&apos;m KANAN, your AI study abroad advisor. 🌍 How
                    can I help you today?
                  </p>
                </div>
                <div className="space-y-2">
                  <p className="font-sans text-[12px] text-white/40 uppercase tracking-wider">
                    Quick questions
                  </p>
                  {starters.map((s) => (
                    <button
                      key={s}
                      onClick={() => sendMessage(s)}
                      className="block w-full text-left font-sans text-[13px] text-[var(--gold)] bg-[var(--gold)]/10 border border-[var(--gold)]/20 rounded-xl px-4 py-2.5 hover:bg-[var(--gold)]/20 transition-colors"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {messages.map((msg, i) => (
              <div
                key={i}
                className={`flex ${
                  msg.role === "user" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`max-w-[85%] p-3.5 font-sans text-[14px] leading-relaxed whitespace-pre-wrap ${
                    msg.role === "user"
                      ? "bg-[var(--gold)] text-[var(--navy)] rounded-tl-2xl rounded-tr-2xl rounded-bl-2xl"
                      : "bg-[var(--slate)] text-white rounded-tr-2xl rounded-br-2xl rounded-bl-2xl"
                  }`}
                >
                  {msg.parts[0]?.text}
                </div>
              </div>
            ))}

            {/* Typing indicator */}
            {loading && (
              <div className="flex justify-start">
                <div className="bg-[var(--slate)] rounded-tr-2xl rounded-br-2xl rounded-bl-2xl p-4 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-white/50 typing-dot-1" />
                  <span className="w-2 h-2 rounded-full bg-white/50 typing-dot-2" />
                  <span className="w-2 h-2 rounded-full bg-white/50 typing-dot-3" />
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <form
            onSubmit={handleSubmit}
            className="px-4 py-3 border-t border-white/10 flex items-center gap-2"
          >
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about studying abroad..."
              className="flex-1 bg-white/5 border border-white/15 rounded-full px-4 py-2.5 font-sans text-[14px] text-white placeholder-white/40 focus:outline-none focus:border-[var(--gold)]/50 transition-colors"
            />
            <button
              type="submit"
              disabled={!input.trim() || loading}
              aria-label="Send message"
              className="w-10 h-10 rounded-full bg-[var(--gold)] flex items-center justify-center text-[var(--navy)] hover:shadow-lg hover:shadow-[var(--gold)]/20 transition-all disabled:opacity-40"
            >
              <ArrowUp size={18} />
            </button>
          </form>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
