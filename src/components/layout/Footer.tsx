"use client";

import { Instagram, Linkedin, Twitter } from "lucide-react";
import { motion } from "framer-motion";

const quickLinks = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Success Stories", href: "#success-stories" },
  { label: "FAQ", href: "#faq" },
  { label: "Consultation", href: "#consultation" },
];

const socialLinks = [
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Linkedin, href: "#", label: "LinkedIn" },
  { icon: Twitter, href: "#", label: "Twitter / X" },
];

export default function Footer() {
  const handleClick = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="bg-[var(--slate)] border-t-2 border-[var(--gold)]">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
          {/* Col 1: Brand */}
          <div>
            <h3 className="font-serif text-[28px] font-bold text-[var(--gold)] mb-3">
              KANAN
            </h3>
            <p className="font-sans text-[14px] text-white/60 mb-6 max-w-xs">
              Your trusted AI-powered study abroad consultancy — guiding
              students from dream to destination.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="w-10 h-10 rounded-full border border-[var(--gold)]/30 flex items-center justify-center text-[var(--gold)] hover:bg-[var(--gold)] hover:text-[var(--navy)] transition-all duration-300"
                >
                  <s.icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div>
            <h4 className="font-sans text-[14px] font-semibold text-white uppercase tracking-wider mb-6">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => handleClick(link.href)}
                    className="font-sans text-[14px] text-white/60 hover:text-[var(--gold)] transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Contact */}
          <div>
            <h4 className="font-sans text-[14px] font-semibold text-white uppercase tracking-wider mb-6">
              Contact
            </h4>
            <ul className="space-y-3 font-sans text-[14px] text-white/60">
              <li>
                <a
                  href="mailto:hello@kanan.co"
                  className="hover:text-[var(--gold)] transition-colors"
                >
                  hello@kanan.co
                </a>
              </li>
              <li>
                <a
                  href="tel:+919876543210"
                  className="hover:text-[var(--gold)] transition-colors"
                >
                  +91 98765 43210
                </a>
              </li>
              <li>Ahmedabad, India</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10 py-6">
        <p className="text-center font-sans text-[13px] text-white/40">
          © 2025 KANAN. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
