"use client";

import { motion, useReducedMotion, useInView, useSpring, useMotionValue, Variants } from "framer-motion";
import { useRef, useEffect, useState } from "react";

const stats = [
  { value: 500, suffix: "+", label: "Students Placed" },
  { value: 12, suffix: "+", label: "Countries Covered" },
  { value: 8, suffix: "+", label: "Years of Experience" },
  { value: 50, suffix: "+", label: "Universities Partnered" },
];

function AnimatedNumber({
  value,
  suffix,
  inView,
}: {
  value: number;
  suffix: string;
  inView: boolean;
}) {
  const motionValue = useMotionValue(0);
  const spring = useSpring(motionValue, { stiffness: 50, damping: 20 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (inView) {
      motionValue.set(value);
    }
  }, [inView, value, motionValue]);

  useEffect(() => {
    const unsubscribe = spring.on("change", (v: number) => {
      setDisplay(Math.round(v));
    });
    return unsubscribe;
  }, [spring]);

  return (
    <span className="font-serif text-[48px] font-bold text-[var(--gold)]">
      {display}
      {suffix}
    </span>
  );
}

export default function About() {
  const prefersReducedMotion = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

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
    <section id="about" className="bg-[var(--cream)] py-16 md:py-24">
      <motion.div
        ref={ref}
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        className="max-w-7xl mx-auto px-6 md:px-12"
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Text */}
          <div>
            <motion.span
              variants={itemVariants}
              className="font-sans text-[13px] font-semibold uppercase tracking-[0.2em] text-[var(--gold)] mb-4 block"
            >
              About KANAN
            </motion.span>
            <motion.h2
              variants={itemVariants}
              className="font-serif text-[36px] md:text-[48px] font-semibold text-[var(--navy)] leading-tight mb-6"
            >
              Guiding Dreams
              <br />
              Across Borders
            </motion.h2>
            <motion.p
              variants={itemVariants}
              className="font-sans text-[16px] text-[var(--muted)] leading-relaxed mb-4"
            >
              KANAN is a next-generation study abroad consultancy powered by AI.
              We combine cutting-edge technology with deep human expertise to
              make your international education journey seamless and stress-free.
            </motion.p>
            <motion.p
              variants={itemVariants}
              className="font-sans text-[16px] text-[var(--muted)] leading-relaxed"
            >
              From university selection and admissions to visa processing and
              pre-departure briefings, our team ensures you&apos;re never alone in
              this transformative journey. We serve students across India with
              personalized guidance for top destinations worldwide.
            </motion.p>
          </div>

          {/* Right: Stats grid */}
          <motion.div
            variants={itemVariants}
            className="grid grid-cols-2 gap-6"
          >
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="bg-white rounded-2xl p-8 text-center shadow-sm border border-[var(--navy)]/5"
              >
                <AnimatedNumber
                  value={stat.value}
                  suffix={stat.suffix}
                  inView={isInView}
                />
                <p className="font-sans text-[14px] text-[var(--muted)] mt-2">
                  {stat.label}
                </p>
              </div>
            ))}
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
