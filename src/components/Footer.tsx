"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Logo from "./Logo";
import { ArrowUp, Github, Linkedin, Twitter, Instagram, ShieldCheck, Mail } from "lucide-react";

export default function Footer() {
  const footerRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: footerRef,
    offset: ["start end", "end end"],
  });

  const wordmarkY = useTransform(scrollYProgress, [0, 1], [65, 0]);
  const wordmarkScale = useTransform(scrollYProgress, [0, 1], [0.88, 1]);
  const wordmarkOpacity = useTransform(scrollYProgress, [0, 1], [0.2, 1]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      ref={footerRef}
      className="relative text-white pt-20 pb-10 border-t border-white/[0.08] overflow-hidden bg-[#020205]/90 backdrop-blur-xl"
    >
      {/* Subtle Bottom Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[700px] h-[240px] bg-[#7C5CFF]/15 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 mb-16">
          {/* Brand Info (5 cols) */}
          <div className="lg:col-span-5 flex flex-col items-start space-y-6">
            <Logo size="lg" glow={true} />

            <p className="text-sm text-[#A1A1B5] leading-relaxed max-w-sm">
              Techlifa Technologies is an elite web and mobile app development agency based in India. We design and engineer digital flagships for ambitious businesses worldwide.
            </p>

            {/* Live Operational Status */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-emerald-950/40 border border-emerald-500/30 text-emerald-400 text-xs font-mono">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span>All Systems Operational • Taking New Projects</span>
            </div>

            {/* Direct Phone / WhatsApp Pill */}
            <a
              href="https://wa.me/919580849709?text=Hello%20Techlifa%20Technologies,%20I%20would%20like%20to%20discuss%20a%20project."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-white/[0.03] hover:bg-emerald-950/40 border border-white/10 hover:border-emerald-500/40 text-zinc-300 hover:text-emerald-300 text-xs font-mono transition-all"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              <span>WhatsApp / Call: +91 95808 49709</span>
            </a>

            {/* Direct Email Pill */}
            <a
              href="mailto:techlifatechnologiesint@gmail.com"
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-white/[0.03] hover:bg-violet-950/40 border border-white/10 hover:border-violet-500/40 text-zinc-300 hover:text-white text-xs font-mono transition-all"
            >
              <Mail className="w-3.5 h-3.5 text-[#8B6CFF]" />
              <span>techlifatechnologiesint@gmail.com</span>
            </a>

            {/* Social Icons */}
            <div className="flex items-center gap-2.5 pt-2">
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
                  className="p-2.5 rounded-xl bg-white/[0.03] border border-white/[0.08] text-zinc-400 hover:text-white hover:border-violet-500 hover:bg-violet-500/10 transition-all"
                  aria-label={s.name}
                >
                  <s.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links: Services (3 cols) */}
          <div className="lg:col-span-3">
            <h4 className="font-heading text-xs font-semibold uppercase tracking-wider text-white mb-5">
              Services
            </h4>
            <ul className="space-y-3 text-xs sm:text-sm text-[#A1A1B5]">
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  Website Development
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  E-Commerce Platforms
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  Custom Web Applications
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  iOS & Android Mobile Apps
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  UI/UX & Product Design
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  Performance & Maintenance
                </a>
              </li>
            </ul>
          </div>

          {/* Quick Links: Navigation (2 cols) */}
          <div className="lg:col-span-2">
            <h4 className="font-heading text-xs font-semibold uppercase tracking-wider text-white mb-5">
              Explore
            </h4>
            <ul className="space-y-3 text-xs sm:text-sm text-[#A1A1B5]">
              <li>
                <a href="#why-us" className="hover:text-white transition-colors">
                  Why Choose Us
                </a>
              </li>
              <li>
                <a href="#work" className="hover:text-white transition-colors">
                  Featured Work
                </a>
              </li>
              <li>
                <a href="#apps" className="hover:text-white transition-colors">
                  Client Mobile Apps
                </a>
              </li>
              <li>
                <a href="#process" className="hover:text-white transition-colors">
                  Our Process
                </a>
              </li>
              <li>
                <a href="#tech-stack" className="hover:text-white transition-colors">
                  Tech Stack
                </a>
              </li>
              <li>
                <a href="#pricing" className="hover:text-white transition-colors">
                  Pricing Plans
                </a>
              </li>
              <li>
                <a href="#testimonials" className="hover:text-white transition-colors">
                  Testimonials
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-white transition-colors">
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          {/* Quick Links: Trust & Legal (2 cols) */}
          <div className="lg:col-span-2">
            <h4 className="font-heading text-xs font-semibold uppercase tracking-wider text-white mb-5">
              Trust & Legal
            </h4>
            <ul className="space-y-3 text-xs sm:text-sm text-[#A1A1B5]">
              <li className="flex items-center gap-1.5 text-zinc-400">
                <ShieldCheck className="w-3.5 h-3.5 text-[#8B6CFF]" />
                <span>100% Code Handover</span>
              </li>
              <li className="flex items-center gap-1.5 text-zinc-400">
                <ShieldCheck className="w-3.5 h-3.5 text-[#8B6CFF]" />
                <span>NDA Protected</span>
              </li>
              <li className="flex items-center gap-1.5 text-zinc-400">
                <ShieldCheck className="w-3.5 h-3.5 text-[#8B6CFF]" />
                <span>Milestone Billing</span>
              </li>
              <li className="pt-2 text-[11px] text-zinc-500 font-mono">
                GST Registered Agency
              </li>
              <li className="pt-1">
                <a
                  href="tel:+919580849709"
                  className="text-xs font-mono text-zinc-400 hover:text-white transition-colors"
                >
                  Direct: +91 95808 49709
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Monumental Scroll-Revealed Creative Agency Wordmark */}
        <div className="pt-8 pb-6 border-t border-white/[0.08] overflow-hidden select-none">
          <motion.div
            style={{ y: wordmarkY, scale: wordmarkScale, opacity: wordmarkOpacity }}
            className="font-display text-[clamp(2.1rem,8.2vw,7.2rem)] font-extrabold leading-[0.88] tracking-tight text-center uppercase whitespace-nowrap text-transparent bg-clip-text bg-gradient-to-b from-white/35 via-white/15 to-transparent origin-bottom"
          >
            TECHLIFA
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 border-t border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-400 font-mono">
          <div>
            © 2026 Techlifa Technologies • Mumbai & Pan-India Remote.
          </div>

          <div className="flex items-center gap-6">
            <button
              onClick={scrollToTop}
              className="inline-flex items-center gap-2 text-zinc-300 hover:text-white transition-colors cursor-pointer uppercase tracking-wider"
            >
              <span>Back to top</span>
              <ArrowUp className="w-3.5 h-3.5 text-[#00F0FF]" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
