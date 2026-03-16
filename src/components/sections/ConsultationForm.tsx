"use client";

import { useState } from "react";
import { motion, useReducedMotion, AnimatePresence, Variants } from "framer-motion";
import { Check } from "lucide-react";


const destinations = [
  "UK",
  "Canada",
  "Australia",
  "Germany",
  "Netherlands",
  "USA",
  "Other",
];

const intakes = [
  "Jan 2025",
  "May 2025",
  "Sep 2025",
  "Jan 2026",
  "May 2026",
  "Sep 2026",
];

const qualifications = [
  "High School",
  "Bachelor's In Progress",
  "Bachelor's Complete",
  "Master's Complete",
];

interface FormData {
  fullName: string;
  phone: string;
  email: string;
  destination: string;
  intake: string;
  qualification: string;
  message: string;
}

const initialFormData: FormData = {
  fullName: "",
  phone: "",
  email: "",
  destination: "",
  intake: "",
  qualification: "",
  message: "",
};

export default function ConsultationForm() {
  const prefersReducedMotion = useReducedMotion();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [errors, setErrors] = useState<Partial<FormData>>({});
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const update = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: "" }));
  };

  const validateStep = (s: number): boolean => {
    const newErrors: Partial<FormData> = {};
    if (s === 1) {
      if (!formData.fullName.trim()) newErrors.fullName = "Name is required";
      if (!formData.phone.trim()) newErrors.phone = "Phone is required";
      if (!formData.email.trim()) newErrors.email = "Email is required";
      else if (!/\S+@\S+\.\S+/.test(formData.email))
        newErrors.email = "Invalid email";
    } else if (s === 2) {
      if (!formData.destination)
        newErrors.destination = "Select a destination";
      if (!formData.intake) newErrors.intake = "Select an intake";
      if (!formData.qualification)
        newErrors.qualification = "Select qualification";
    } else if (s === 3) {
      if (!formData.message.trim())
        newErrors.message = "Please share your goals";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const nextStep = () => {
    if (validateStep(step)) setStep((s) => Math.min(s + 1, 3));
  };

  const prevStep = () => setStep((s) => Math.max(s - 1, 1));

  const handleSubmit = async () => {
    if (!validateStep(3)) return;
    setSubmitting(true);
    try {
      const response = await fetch(`https://formsubmit.co/ajax/${process.env.NEXT_PUBLIC_FORMSUBMIT_EMAIL || "hello@kanan.co"}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: formData.fullName,
          email: formData.email,
          phone: formData.phone,
          destination: formData.destination,
          intake: formData.intake,
          qualification: formData.qualification,
          message: formData.message,
          _subject: "New Consultation Request from KANAN",
          _template: "table",
        }),
      });
      
      if (!response.ok) throw new Error("Submission failed");
      
      setSubmitted(true);
    } catch {
      setErrors({ message: "Failed to submit. Please try again." });
    } finally {
      setSubmitting(false);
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

  const inputClass =
    "w-full bg-white/5 border border-white/20 rounded-xl px-4 py-3 font-sans text-[16px] text-white placeholder-white/40 focus:outline-none focus:border-[var(--gold)] focus:ring-1 focus:ring-[var(--gold)]/30 transition-colors";
  const selectClass =
    "w-full bg-white/5 border border-white/20 rounded-xl px-4 py-3 font-sans text-[16px] text-white focus:outline-none focus:border-[var(--gold)] focus:ring-1 focus:ring-[var(--gold)]/30 transition-colors appearance-none cursor-pointer";
  const errorClass = "font-sans text-[13px] text-red-400 mt-1";

  return (
    <section id="consultation" className="bg-[var(--navy)] py-16 md:py-24">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="max-w-7xl mx-auto px-6 md:px-12"
      >
        <motion.div variants={itemVariants} className="text-center mb-12 md:mb-16">
          <span className="font-sans text-[13px] font-semibold uppercase tracking-[0.2em] text-[var(--gold)] mb-4 block">
            Get Started
          </span>
          <h2 className="font-serif text-[36px] md:text-[48px] font-semibold text-white leading-tight">
            Book Your Free Consultation
          </h2>
        </motion.div>

        <motion.div variants={itemVariants} className="max-w-2xl mx-auto">
          <div className="bg-white/5 backdrop-blur-xl border border-white/20 rounded-3xl p-6 md:p-10">
            {submitted ? (
              /* Success State */
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-12"
              >
                <svg
                  className="w-20 h-20 mx-auto mb-6"
                  viewBox="0 0 52 52"
                  fill="none"
                >
                  <circle
                    className="checkmark-circle"
                    cx="26"
                    cy="26"
                    r="24"
                    stroke="var(--gold)"
                    strokeWidth="3"
                    fill="none"
                  />
                  <path
                    className="checkmark-check"
                    d="M14 27l7 7 16-16"
                    stroke="var(--gold)"
                    strokeWidth="3"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <h3 className="font-serif text-[28px] font-semibold text-white mb-4">
                  Thank you!
                </h3>
                <p className="font-sans text-[16px] text-white/70">
                  We&apos;ll be in touch within 24 hours.
                </p>
              </motion.div>
            ) : (
              <>
                {/* Progress bar */}
                <div className="mb-8">
                  <div className="flex items-center justify-between mb-4">
                    {[1, 2, 3].map((s) => (
                      <div
                        key={s}
                        className="flex items-center"
                      >
                        <div
                          className={`w-9 h-9 rounded-full flex items-center justify-center font-sans text-[14px] font-semibold transition-colors ${
                            s < step
                              ? "bg-[var(--gold)] text-[var(--navy)]"
                              : s === step
                              ? "bg-[var(--gold)] text-[var(--navy)]"
                              : "border border-white/30 text-white/30"
                          }`}
                        >
                          {s < step ? <Check size={16} /> : s}
                        </div>
                        {s < 3 && (
                          <div
                            className={`hidden sm:block w-16 md:w-24 lg:w-32 h-[2px] mx-2 transition-colors ${
                              s < step
                                ? "bg-[var(--gold)]"
                                : "bg-white/10"
                            }`}
                          />
                        )}
                      </div>
                    ))}
                  </div>
                  <div className="w-full bg-white/10 rounded-full h-1">
                    <div
                      className="bg-[var(--gold)] h-1 rounded-full transition-all duration-500"
                      style={{ width: `${((step - 1) / 2) * 100}%` }}
                    />
                  </div>
                </div>

                {/* Form Steps */}
                <AnimatePresence mode="wait">
                  {step === 1 && (
                    <motion.div
                      key="step1"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ duration: 0.3 }}
                      className="space-y-5"
                    >
                      <h3 className="font-sans text-[20px] font-semibold text-white mb-6">
                        Personal Information
                      </h3>
                      <div>
                        <input
                          type="text"
                          placeholder="Full Name"
                          value={formData.fullName}
                          onChange={(e) => update("fullName", e.target.value)}
                          className={inputClass}
                        />
                        {errors.fullName && (
                          <p className={errorClass}>{errors.fullName}</p>
                        )}
                      </div>
                      <div>
                        <input
                          type="tel"
                          placeholder="Phone Number"
                          value={formData.phone}
                          onChange={(e) => update("phone", e.target.value)}
                          className={inputClass}
                        />
                        {errors.phone && (
                          <p className={errorClass}>{errors.phone}</p>
                        )}
                      </div>
                      <div>
                        <input
                          type="email"
                          placeholder="Email Address"
                          value={formData.email}
                          onChange={(e) => update("email", e.target.value)}
                          className={inputClass}
                        />
                        {errors.email && (
                          <p className={errorClass}>{errors.email}</p>
                        )}
                      </div>
                    </motion.div>
                  )}

                  {step === 2 && (
                    <motion.div
                      key="step2"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ duration: 0.3 }}
                      className="space-y-5"
                    >
                      <h3 className="font-sans text-[20px] font-semibold text-white mb-6">
                        Study Intent
                      </h3>
                      <div>
                        <select
                          value={formData.destination}
                          onChange={(e) => update("destination", e.target.value)}
                          className={selectClass}
                        >
                          <option value="" disabled className="text-gray-900">
                            Preferred Destination
                          </option>
                          {destinations.map((d) => (
                            <option key={d} value={d} className="text-gray-900">
                              {d}
                            </option>
                          ))}
                        </select>
                        {errors.destination && (
                          <p className={errorClass}>{errors.destination}</p>
                        )}
                      </div>
                      <div>
                        <select
                          value={formData.intake}
                          onChange={(e) => update("intake", e.target.value)}
                          className={selectClass}
                        >
                          <option value="" disabled className="text-gray-900">
                            Intended Intake
                          </option>
                          {intakes.map((i) => (
                            <option key={i} value={i} className="text-gray-900">
                              {i}
                            </option>
                          ))}
                        </select>
                        {errors.intake && (
                          <p className={errorClass}>{errors.intake}</p>
                        )}
                      </div>
                      <div>
                        <select
                          value={formData.qualification}
                          onChange={(e) =>
                            update("qualification", e.target.value)
                          }
                          className={selectClass}
                        >
                          <option value="" disabled className="text-gray-900">
                            Current Qualification
                          </option>
                          {qualifications.map((q) => (
                            <option key={q} value={q} className="text-gray-900">
                              {q}
                            </option>
                          ))}
                        </select>
                        {errors.qualification && (
                          <p className={errorClass}>{errors.qualification}</p>
                        )}
                      </div>
                    </motion.div>
                  )}

                  {step === 3 && (
                    <motion.div
                      key="step3"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ duration: 0.3 }}
                      className="space-y-5"
                    >
                      <h3 className="font-sans text-[20px] font-semibold text-white mb-6">
                        Your Message
                      </h3>
                      <div>
                        <textarea
                          placeholder="Tell us about your goals or any specific questions"
                          rows={4}
                          value={formData.message}
                          onChange={(e) => update("message", e.target.value)}
                          className={`${inputClass} resize-none`}
                        />
                        {errors.message && (
                          <p className={errorClass}>{errors.message}</p>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Navigation */}
                <div className="flex justify-between mt-8">
                  {step > 1 ? (
                    <button
                      onClick={prevStep}
                      className="font-sans text-[14px] font-medium text-white/60 hover:text-white transition-colors px-6 py-3"
                    >
                      ← Back
                    </button>
                  ) : (
                    <div />
                  )}

                  {step < 3 ? (
                    <motion.button
                      whileHover={prefersReducedMotion ? {} : { scale: 1.03 }}
                      whileTap={prefersReducedMotion ? {} : { scale: 0.97 }}
                      onClick={nextStep}
                      className="font-sans text-[16px] font-semibold bg-[var(--gold)] text-[var(--navy)] rounded-full px-8 py-3 hover:shadow-lg hover:shadow-[var(--gold)]/20 transition-shadow"
                    >
                      Continue →
                    </motion.button>
                  ) : (
                    <motion.button
                      whileHover={prefersReducedMotion ? {} : { scale: 1.03 }}
                      whileTap={prefersReducedMotion ? {} : { scale: 0.97 }}
                      onClick={handleSubmit}
                      disabled={submitting}
                      className="font-sans text-[16px] font-semibold bg-[var(--gold)] text-[var(--navy)] rounded-full px-8 py-3 hover:shadow-lg hover:shadow-[var(--gold)]/20 transition-shadow disabled:opacity-60"
                    >
                      {submitting ? "Submitting..." : "Submit Request →"}
                    </motion.button>
                  )}
                </div>
              </>
            )}
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
