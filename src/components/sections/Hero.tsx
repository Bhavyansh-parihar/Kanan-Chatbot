"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ChevronDown } from "lucide-react";

export default function Hero() {
  const prefersReducedMotion = useReducedMotion();

  const fadeUp = prefersReducedMotion
    ? {}
    : {
        initial: { opacity: 0, y: 40 },
        animate: { opacity: 1, y: 0 },
      };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[var(--navy)]"
    >
      {/* Animated gradient mesh */}
      <div className="absolute inset-0 hero-gradient-mesh" />

      {/* Grain overlay */}
      <div className="absolute inset-0 grain-overlay opacity-20 pointer-events-none" />

      {/* Floating gold ring SVG */}
      <svg
        className="absolute bottom-12 right-8 md:bottom-20 md:right-20 w-48 h-48 md:w-72 md:h-72 opacity-10"
        viewBox="0 0 200 200"
        fill="none"
      >
        <circle
          cx="100"
          cy="100"
          r="80"
          stroke="var(--gold)"
          strokeWidth="2"
        />
        <circle
          cx="100"
          cy="100"
          r="60"
          stroke="var(--gold)"
          strokeWidth="1"
          strokeDasharray="8 8"
        />
      </svg>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 text-center">
        {/* Eyebrow */}
        <motion.div
          {...fadeUp}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="inline-flex items-center gap-2 bg-[var(--gold)]/10 border border-[var(--gold)]/30 rounded-full px-5 py-2 mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-[var(--gold)]" />
          <span className="font-sans text-[13px] font-medium text-[var(--gold)]">
            Trusted by 500+ students worldwide
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          {...fadeUp}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="font-serif text-[56px] md:text-[80px] lg:text-[96px] font-bold text-white leading-[1.05] mb-6"
        >
          Your Future Abroad
          <br />
          <span className="text-[var(--gold)]">Starts Here</span>
        </motion.h1>

        {/* Sub-headline */}
        <motion.p
          {...fadeUp}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="font-sans text-[18px] md:text-[20px] text-white/70 max-w-xl mx-auto mb-10"
        >
          Get instant AI-powered answers to your study abroad questions — then
          connect with our expert advisors.
        </motion.p>

        {/* CTAs */}
        <motion.div
          {...fadeUp}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <motion.button
            whileHover={prefersReducedMotion ? {} : { scale: 1.03 }}
            whileTap={prefersReducedMotion ? {} : { scale: 0.97 }}
            onClick={() => {
              // Trigger chatbot open — dispatch custom event
              window.dispatchEvent(new CustomEvent("open-chatbot"));
            }}
            className="font-sans text-[16px] font-semibold bg-[var(--gold)] text-[var(--navy)] rounded-full px-8 py-4 hover:shadow-lg hover:shadow-[var(--gold)]/20 transition-shadow"
          >
            Chat with AI Advisor
          </motion.button>
          <motion.button
            whileHover={prefersReducedMotion ? {} : { scale: 1.03 }}
            whileTap={prefersReducedMotion ? {} : { scale: 0.97 }}
            onClick={() => {
              const el = document.querySelector("#consultation");
              if (el) el.scrollIntoView({ behavior: "smooth" });
            }}
            className="font-sans text-[16px] font-semibold text-white border border-white/40 rounded-full px-8 py-4 hover:border-white hover:bg-white/5 transition-all"
          >
            Get Free Consultation
          </motion.button>
        </motion.div>

        {/* Scroll chevron */}
        <motion.div
          {...fadeUp}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-16"
        >
          <button
            onClick={() => {
              const el = document.querySelector("#about");
              if (el) el.scrollIntoView({ behavior: "smooth" });
            }}
            aria-label="Scroll down"
            className="inline-block text-white/40 hover:text-white/70 transition-colors bounce-slow"
          >
            <ChevronDown size={32} />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
