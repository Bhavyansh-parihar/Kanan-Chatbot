"use client";

import { motion, useReducedMotion, Variants } from "framer-motion";
import {
  GraduationCap,
  FileText,
  BookOpen,
  Award,
  Home,
  Plane,
} from "lucide-react";

const services = [
  {
    icon: GraduationCap,
    title: "University Admissions",
    desc: "Expert guidance for top universities across 12+ countries.",
  },
  {
    icon: FileText,
    title: "Visa Processing",
    desc: "End-to-end visa application support with high approval rates.",
  },
  {
    icon: BookOpen,
    title: "IELTS / Test Prep",
    desc: "Strategies and resources for IELTS, TOEFL, PTE, GRE & GMAT.",
  },
  {
    icon: Award,
    title: "Scholarships",
    desc: "Discover and apply for merit-based and country-specific funding.",
  },
  {
    icon: Home,
    title: "Accommodation",
    desc: "Secure safe, affordable housing before you even arrive.",
  },
  {
    icon: Plane,
    title: "Pre-Departure Briefing",
    desc: "Everything you need to know before boarding your flight.",
  },
];

export default function Services() {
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
    <section id="services" className="bg-[var(--navy)] py-16 md:py-24">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="max-w-7xl mx-auto px-6 md:px-12"
      >
        <motion.div variants={itemVariants} className="text-center mb-16">
          <span className="font-sans text-[13px] font-semibold uppercase tracking-[0.2em] text-[var(--gold)] mb-4 block">
            Our Services
          </span>
          <h2 className="font-serif text-[36px] md:text-[48px] font-semibold text-white leading-tight">
            What We Help You With
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <motion.div
              key={service.title}
              variants={itemVariants}
              whileHover={
                prefersReducedMotion
                  ? {}
                  : {
                      y: -4,
                      boxShadow: "0 20px 40px rgba(0,0,0,0.12)",
                    }
              }
              className="group bg-[var(--slate)] rounded-2xl p-8 border border-white/5 transition-all duration-300 hover:border-t-4 hover:border-t-[var(--gold)]"
            >
              <service.icon
                className="text-[var(--gold)] mb-5"
                size={40}
                strokeWidth={1.5}
              />
              <h3 className="font-sans text-[18px] font-bold text-white mb-3">
                {service.title}
              </h3>
              <p className="font-sans text-[14px] text-white/60 leading-relaxed">
                {service.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
