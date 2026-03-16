"use client";

import { motion, useReducedMotion, Variants } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    q: "What countries does KANAN help with?",
    a: "UK, Canada, Australia, Germany, Netherlands, USA, and more. We cover 12+ top study destinations with in-depth expertise in each country's requirements and processes.",
  },
  {
    q: "Do I need an IELTS score to apply?",
    a: "Most universities require IELTS 6.0–7.0. Some accept alternatives like TOEFL or PTE. We can help you determine which test is best for your target university.",
  },
  {
    q: "How long does the visa process take?",
    a: "Typically 4–12 weeks depending on the country and your application completeness. Our team ensures your documentation is error-free to avoid delays.",
  },
  {
    q: "Can KANAN help with scholarships?",
    a: "Yes. We identify merit and country-specific scholarships based on your profile. Many students we work with secure partial or full funding for their programs.",
  },
  {
    q: "What's the minimum budget to study abroad?",
    a: "Varies by country. Approx ₹15–40L per year including tuition and living costs. Countries like Germany offer tuition-free programs at public universities.",
  },
  {
    q: "When should I start the application process?",
    a: "At least 12 months before your intended intake. This gives you enough time for test preparation, shortlisting universities, and completing applications.",
  },
  {
    q: "Is the AI chatbot available 24/7?",
    a: "Yes! The AI advisor is available any time for instant answers to your study abroad questions. For personalized guidance, our human advisors are available during business hours.",
  },
  {
    q: "How do I book a human consultation?",
    a: "Fill the consultation form on this page. An advisor will contact you within 24 hours. You can also reach us directly via phone or email.",
  },
];

export default function FAQ() {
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
    <section id="faq" className="bg-[var(--cream)] py-16 md:py-24">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="max-w-7xl mx-auto px-6 md:px-12"
      >
        <motion.div variants={itemVariants} className="text-center mb-12 md:mb-16">
          <span className="font-sans text-[13px] font-semibold uppercase tracking-[0.2em] text-[var(--gold)] mb-4 block">
            FAQ
          </span>
          <h2 className="font-serif text-[36px] md:text-[48px] font-semibold text-[var(--navy)] leading-tight">
            Frequently Asked Questions
          </h2>
        </motion.div>

        <motion.div variants={itemVariants} className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((faq, i) => (
              <AccordionItem
                key={i}
                value={`faq-${i}`}
                className="bg-white rounded-xl border border-[var(--navy)]/10 px-6 overflow-hidden data-[state=open]:shadow-md transition-shadow"
              >
                <AccordionTrigger className="font-sans text-[16px] font-semibold text-[var(--navy)] hover:text-[var(--gold)] py-5 hover:no-underline text-left">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="font-sans text-[15px] text-[var(--muted)] leading-relaxed pb-5">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </motion.div>
    </section>
  );
}
