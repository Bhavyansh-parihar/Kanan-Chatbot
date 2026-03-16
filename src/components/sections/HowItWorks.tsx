"use client";

import { motion, useReducedMotion, Variants } from "framer-motion";
import { MessageSquare, Search, Calendar, CheckCircle } from "lucide-react";

const steps = [
  {
    num: 1,
    icon: MessageSquare,
    title: "Ask the AI",
    desc: "Chat with KANAN's AI for instant answers to any study abroad question.",
  },
  {
    num: 2,
    icon: Search,
    title: "Explore Options",
    desc: "Browse universities, countries, requirements, and scholarships.",
  },
  {
    num: 3,
    icon: Calendar,
    title: "Book a Consultation",
    desc: "Fill the form; our advisor contacts you within 24 hours.",
  },
  {
    num: 4,
    icon: CheckCircle,
    title: "Get Admitted",
    desc: "We guide you all the way — from application to arrival.",
  },
];

export default function HowItWorks() {
  const prefersReducedMotion = useReducedMotion();

  const containerVariants: Variants = prefersReducedMotion
    ? { hidden: {}, visible: {} }
    : {
        hidden: { opacity: 0 },
        visible: {
          opacity: 1,
          transition: { staggerChildren: 0.08 },
        },
      };

  const itemVariants: Variants = prefersReducedMotion
    ? { hidden: {}, visible: {} }
    : {
        hidden: { opacity: 0, y: 40 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
      };

  return (
    <section id="how-it-works" className="bg-[var(--cream)] py-16 md:py-24">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="max-w-7xl mx-auto px-6 md:px-12"
      >
        <motion.div variants={itemVariants} className="text-center mb-16">
          <span className="font-sans text-[13px] font-semibold uppercase tracking-[0.2em] text-[var(--gold)] mb-4 block">
            How It Works
          </span>
          <h2 className="font-serif text-[36px] md:text-[48px] font-semibold text-[var(--navy)] leading-tight">
            Your Journey in 4 Steps
          </h2>
        </motion.div>

        {/* Steps */}
        <div className="relative">
          {/* Connecting line — desktop */}
          <div className="hidden lg:block absolute top-[52px] left-[15%] right-[15%] h-[2px] border-t-2 border-dashed border-[var(--gold)]/40" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
            {steps.map((step) => (
              <motion.div
                key={step.num}
                variants={itemVariants}
                className="relative flex flex-col items-center text-center"
              >
                {/* Number circle */}
                <div className="relative z-10 w-[64px] h-[64px] rounded-full bg-[var(--gold)] flex items-center justify-center mb-6 shadow-lg shadow-[var(--gold)]/20">
                  <span className="font-serif text-[24px] font-bold text-[var(--navy)]">
                    {step.num}
                  </span>
                </div>

                {/* Mobile connecting line */}
                {step.num < 4 && (
                  <div className="sm:hidden w-[2px] h-8 border-l-2 border-dashed border-[var(--gold)]/40 -mt-3 mb-3" />
                )}

                <h3 className="font-sans text-[20px] font-semibold text-[var(--navy)] mb-2">
                  {step.title}
                </h3>
                <p className="font-sans text-[14px] text-[var(--muted)] leading-relaxed max-w-[240px]">
                  {step.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
