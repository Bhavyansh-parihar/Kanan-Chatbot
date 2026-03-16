"use client";

import { useState, useEffect } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { MessageCircle, X } from "lucide-react";
import dynamic from "next/dynamic";

const Chatbot = dynamic(() => import("@/components/ui/Chatbot"), {
  ssr: false,
});

export default function ChatFAB() {
  const prefersReducedMotion = useReducedMotion();
  const [isOpen, setIsOpen] = useState(false);
  const [showPulse, setShowPulse] = useState(true);

  useEffect(() => {
    // Stop pulse after 5 seconds
    const timer = setTimeout(() => setShowPulse(false), 5000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    // Listen for custom event from Hero CTA
    const handler = () => setIsOpen(true);
    window.addEventListener("open-chatbot", handler);
    return () => window.removeEventListener("open-chatbot", handler);
  }, []);

  return (
    <>
      {/* FAB Button */}
      <div className="fixed bottom-6 right-4 md:right-6 z-50">
        {/* Pulse ring */}
        {showPulse && !isOpen && (
          <span className="absolute inset-0 rounded-full bg-[var(--gold)]/30 chat-pulse-ring" />
        )}

        <motion.button
          whileHover={prefersReducedMotion ? {} : { scale: 1.05 }}
          whileTap={prefersReducedMotion ? {} : { scale: 0.95 }}
          onClick={() => {
            setIsOpen(!isOpen);
            setShowPulse(false);
          }}
          aria-label={isOpen ? "Close AI chat" : "Open AI chat"}
          className="relative w-16 h-16 rounded-full bg-[var(--gold)] shadow-xl shadow-[var(--gold)]/30 flex items-center justify-center text-[var(--navy)] hover:shadow-2xl transition-shadow"
        >
          {isOpen ? <X size={24} /> : <MessageCircle size={24} />}
        </motion.button>
      </div>

      {/* Chatbot Drawer */}
      <Chatbot isOpen={isOpen} onClose={() => setIsOpen(false)} />
    </>
  );
}
