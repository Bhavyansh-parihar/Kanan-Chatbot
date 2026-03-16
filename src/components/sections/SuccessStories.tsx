"use client";

import { motion, useReducedMotion, Variants } from "framer-motion";
import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";

const students = [
  {
    name: "Rahul Sharma",
    university: "University of Toronto",
    country: "🇨🇦",
    program: "MSc Computer Science",
    quote:
      "KANAN made the visa process feel effortless. I got my study permit in 3 weeks!",
    avatar: 1,
  },
  {
    name: "Priya Patel",
    university: "University of Manchester",
    country: "🇬🇧",
    program: "MBA",
    quote:
      "The AI chatbot answered every question I had at midnight before my deadline.",
    avatar: 2,
  },
  {
    name: "Arjun Mehta",
    university: "TU Munich",
    country: "🇩🇪",
    program: "MSc Mechanical Engineering",
    quote:
      "From IELTS prep tips to university selection — KANAN guided me at every step.",
    avatar: 3,
  },
  {
    name: "Sneha Reddy",
    university: "University of Melbourne",
    country: "🇦🇺",
    program: "BNursing",
    quote:
      "I was confused about the student visa subclass. KANAN clarified everything instantly.",
    avatar: 4,
  },
  {
    name: "Karan Joshi",
    university: "Hult International Business School",
    country: "🇺🇸",
    program: "MBA",
    quote:
      "Submitted my consultation form and got a callback within 2 hours. Incredible service.",
    avatar: 5,
  },
  {
    name: "Ananya Singh",
    university: "University of Amsterdam",
    country: "🇳🇱",
    program: "MSc Psychology",
    quote:
      "KANAN helped me find scholarships I didn't even know existed for Indian students.",
    avatar: 6,
  },
];

export default function SuccessStories() {
  const prefersReducedMotion = useReducedMotion();
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: "left" | "right") => {
    if (scrollRef.current) {
      const amount = 340;
      scrollRef.current.scrollBy({
        left: dir === "left" ? -amount : amount,
        behavior: "smooth",
      });
    }
  };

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
    <section
      id="success-stories"
      className="bg-[var(--navy)] py-16 md:py-24 overflow-hidden"
    >
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="max-w-7xl mx-auto px-6 md:px-12"
      >
        <motion.div
          variants={itemVariants}
          className="text-center mb-12 md:mb-16"
        >
          <span className="font-sans text-[13px] font-semibold uppercase tracking-[0.2em] text-[var(--gold)] mb-4 block">
            Testimonials
          </span>
          <h2 className="font-serif text-[36px] md:text-[48px] font-semibold text-white leading-tight">
            Students Who Made It
          </h2>
        </motion.div>

        {/* Arrows — desktop */}
        <motion.div
          variants={itemVariants}
          className="hidden md:flex justify-end gap-2 mb-6"
        >
          <button
            onClick={() => scroll("left")}
            aria-label="Scroll left"
            className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white/60 hover:text-white hover:border-[var(--gold)] transition-colors"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            onClick={() => scroll("right")}
            aria-label="Scroll right"
            className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white/60 hover:text-white hover:border-[var(--gold)] transition-colors"
          >
            <ChevronRight size={20} />
          </button>
        </motion.div>

        {/* Carousel */}
        <motion.div variants={itemVariants}>
          <div
            ref={scrollRef}
            className="flex gap-6 overflow-x-auto hide-scrollbar pb-4 snap-x snap-mandatory"
          >
            {students.map((student) => (
              <motion.div
                key={student.name}
                whileHover={
                  prefersReducedMotion
                    ? {}
                    : { y: -4, boxShadow: "0 20px 40px rgba(0,0,0,0.12)" }
                }
                className="flex-shrink-0 w-[300px] md:w-[320px] bg-[var(--slate)] rounded-2xl p-8 border border-white/5 border-t-4 border-t-[var(--gold)] snap-start"
              >
                {/* Avatar */}
                <div className="flex items-center gap-4 mb-5">
                  <div className="relative w-[64px] h-[64px] rounded-full border-2 border-[var(--gold)] overflow-hidden flex-shrink-0">
                    <Image
                      src={`https://i.pravatar.cc/150?img=${student.avatar}`}
                      alt={student.name}
                      fill
                      className="object-cover"
                      sizes="64px"
                    />
                  </div>
                  <div>
                    <h3 className="font-sans text-[18px] font-bold text-white">
                      {student.name}
                    </h3>
                    <p className="font-sans text-[14px] text-[var(--gold)]">
                      {student.university} {student.country}
                    </p>
                    <p className="font-sans text-[13px] text-white/60">
                      {student.program}
                    </p>
                  </div>
                </div>

                {/* Quote */}
                <p className="font-serif text-[16px] italic text-white/80 leading-relaxed">
                  &ldquo;{student.quote}&rdquo;
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
