"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Logo from "./Logo";
import { ArrowUp, Github, Linkedin, Twitter, Instagram, Mail, ShieldCheck } from "lucide-react";

export default function Footer() {
  const footerRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: footerRef,
    offset: ["start end", "end end"],
  });

  const wordmarkY = useTransform(scrollYProgress, [0, 1], [45, 0]);
  const wordmarkOpacity = useTransform(scrollYProgress, [0, 1], [0.15, 0.85]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      ref={footerRef}
      className="relative text-[#F5F3EE] pt-20 pb-10 border-t border-white/[0.08] overflow-hidden bg-[#030307]"
    >
      {/* Subtle Bottom Radial Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[680px] h-[220px] bg-[#7C5CFF]/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 mb-16">
          {/* Brand Summary (5 cols) */}
          <div className="lg:col-span-5 flex flex-col items-start space-y-5">
            <Logo size="md" glow={false} />

            <p className="text-sm text-[#A4A6BA] leading-relaxed max-w-sm">
              Bespoke web, mobile, and 3D creative engineering studio based in India. Direct senior-architect craftsmanship from prototype to production.
            </p>

            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#090912] border border-white/[0.08] text-xs font-mono text-[#E2C792]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#00F0FF]" />
              <span>Taking New Projects • Q4 2026</span>
            </div>

            <div className="flex flex-col sm:flex-row sm:flex-wrap gap-2.5 pt-1">
              <a
                href="https://wa.me/919580849709?text=Hello%20Techlifa%20Technologies,%20I%20would%20like%20to%20discuss%20a%20project."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#090912] hover:bg-[#10101D] border border-white/[0.08] hover:border-[#7C5CFF]/40 text-[#F5F3EE] text-xs font-mono transition-colors"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#00F0FF]" />
                <span>+91 95808 49709</span>
              </a>

              <a
                href="mailto:techlifatechnologiesint@gmail.com"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#090912] hover:bg-[#10101D] border border-white/[0.08] hover:border-[#7C5CFF]/40 text-[#A4A6BA] hover:text-[#F5F3EE] text-xs font-mono transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-[#A28BFF]" />
                <span>techlifatechnologiesint@gmail.com</span>
              </a>
            </div>

            <div className="flex items-center gap-2 pt-1">
              {[
                { name: "GitHub", icon: Github, href: "https://github.com/shuklaji-coder" },
                { name: "LinkedIn", icon: Linkedin, href: "https://www.linkedin.com/in/rohan-shukla-0b8889321/" },
                { name: "Twitter/X", icon: Twitter, href: "https://twitter.com" },
                { name: "Instagram", icon: Instagram, href: "https://instagram.com" },
              ].map((s, idx) => (
                <a
                  key={idx}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-xl bg-[#090912] border border-white/[0.07] text-[#A4A6BA] hover:text-[#F5F3EE] hover:border-[#7C5CFF]/50 transition-colors"
                  aria-label={s.name}
                >
                  <s.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Selected Work & Apps (3 cols) */}
          <div className="lg:col-span-3">
            <h4 className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#6B6B82] mb-5">
              Shipped Products
            </h4>
            <ul className="space-y-3 text-sm text-[#A4A6BA]">
              <li>
                <a href="#work" className="hover:text-[#F5F3EE] transition-colors">
                  ChaloJi Mobility Platform
                </a>
              </li>
              <li>
                <a href="#work" className="hover:text-[#F5F3EE] transition-colors">
                  MITS Sadhana Ecosystem
                </a>
              </li>
              <li>
                <a href="#work" className="hover:text-[#F5F3EE] transition-colors">
                  Cafewala Quick Commerce
                </a>
              </li>
              <li>
                <a href="#apps" className="hover:text-[#F5F3EE] transition-colors">
                  Google Play Store Apps
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Studio Navigation (2 cols) */}
          <div className="lg:col-span-2">
            <h4 className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#6B6B82] mb-5">
              Studio
            </h4>
            <ul className="space-y-3 text-sm text-[#A4A6BA]">
              <li>
                <a href="#services" className="hover:text-[#F5F3EE] transition-colors">
                  Capabilities
                </a>
              </li>
              <li>
                <a href="#process" className="hover:text-[#F5F3EE] transition-colors">
                  Process &amp; Founder
                </a>
              </li>
              <li>
                <a href="#pricing" className="hover:text-[#F5F3EE] transition-colors">
                  Pricing &amp; Estimator
                </a>
              </li>
              <li>
                <a href="#testimonials" className="hover:text-[#F5F3EE] transition-colors">
                  Reviews &amp; FAQ
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-[#F5F3EE] transition-colors">
                  Start a Project
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Back to Top & Guarantee (2 cols) */}
          <div className="lg:col-span-2 flex flex-col justify-between items-start lg:items-end">
            <button
              onClick={scrollToTop}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#090912] hover:bg-[#10101D] border border-white/[0.08] hover:border-[#7C5CFF]/40 text-xs font-mono text-[#F5F3EE] transition-colors cursor-pointer"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5 text-[#A28BFF]" />
            </button>

            <div className="mt-8 lg:mt-0 flex items-center gap-2 text-xs font-mono text-[#6B6B82]">
              <ShieldCheck className="w-4 h-4 text-[#E2C792]" />
              <span>100% IP &amp; GitHub Handover</span>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="pt-8 border-t border-white/[0.07] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-[#6B6B82]">
          <span>© {new Date().getFullYear()} Techlifa Technologies. All rights reserved.</span>
          <span>Engineered in Mumbai • Global Delivery</span>
        </div>

        {/* Oversized Subtle Architectural Wordmark */}
        <motion.div
          style={{ y: wordmarkY, opacity: wordmarkOpacity }}
          className="mt-10 select-none pointer-events-none text-center overflow-hidden"
          aria-hidden="true"
        >
          <span className="font-display font-extrabold uppercase tracking-[-0.04em] text-[15vw] lg:text-[11rem] leading-[0.82] text-white/[0.035] block">
            TECHLIFA
          </span>
        </motion.div>
      </div>
    </footer>
  );
}
