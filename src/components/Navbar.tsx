"use client";

import { useState, useEffect } from "react";
import Logo from "./Logo";
import { Menu, X, ArrowUpRight, Sparkles, Mail, MapPin } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import MagneticButton from "./animations/MagneticButton";
import { sounds } from "@/utils/soundEffects";

interface NavbarProps {
  onOpenQuoteModal: () => void;
}

export default function Navbar({ onOpenQuoteModal }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [istTime, setIstTime] = useState("12:00");

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", handleScroll, { passive: true });

    const updateClock = () => {
      try {
        const now = new Date();
        const formatted = now.toLocaleTimeString("en-IN", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        });
        setIstTime(formatted);
      } catch {}
    };
    updateClock();
    const timer = setInterval(updateClock, 30000);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      clearInterval(timer);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "unset";
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [menuOpen]);

  const quickLinks = [
    { name: "Work", href: "#work" },
    { name: "Capabilities", href: "#services" },
    { name: "Apps", href: "#apps" },
    { name: "Weddings", href: "#weddings" },
    { name: "Pricing", href: "#pricing" },
    { name: "Contact", href: "#contact" },
  ];

  const fullIndexLinks = [
    { num: "01", name: "Selected Works", sub: "ChaloJi, MITS Sadhana & Cafewala", href: "#work" },
    { num: "02", name: "Capabilities", sub: "3D WebGL, Next.js, Flutter & UI/UX", href: "#services" },
    { num: "03", name: "Play Store Apps", sub: "Live Android & iOS Production Suite", href: "#apps" },
    { num: "04", name: "Wedding Atelier", sub: "Bespoke Royal Digital Invitations", href: "#weddings" },
    { num: "05", name: "Engineering Lab", sub: "Process, Tech Stack & Benchmarks", href: "#process" },
    { num: "06", name: "Founder & Vision", sub: "Meet Rohan Shukla — Lead Architect", href: "#founder" },
    { num: "07", name: "Investment Plans", sub: "Cost Calculator & Fixed Tiers", href: "#pricing" },
    { num: "08", name: "Start a Project", sub: "Mumbai Studio • Direct Engineer Access", href: "#contact" },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled ? "py-3" : "py-4 sm:py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            className={`flex items-center justify-between px-4 sm:px-5 py-2.5 rounded-2xl transition-all duration-300 ${
              scrolled
                ? "bg-[#070710]/80 backdrop-blur-2xl border border-white/12 shadow-[0_20px_50px_rgba(0,0,0,0.75)]"
                : "bg-white/[0.025] backdrop-blur-md border border-white/[0.06]"
            }`}
          >
            {/* Brand + Live Mumbai IST Badge */}
            <div className="flex items-center gap-4">
              <Logo size="sm" glow={true} />
              <div className="hidden xl:flex items-center gap-2 pl-4 border-l border-white/10 text-[10px] font-mono tracking-wider text-zinc-400">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span>MUM • {istTime} IST</span>
              </div>
            </div>

            {/* Clean Architectural Nav Pill */}
            <nav className="hidden lg:flex items-center gap-1">
              {quickLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onMouseEnter={() => sounds.playHover()}
                  className="text-xs font-mono uppercase tracking-wider text-zinc-300 hover:text-white px-3.5 py-2 rounded-xl transition-all hover:bg-white/[0.06]"
                >
                  {link.name}
                </a>
              ))}
            </nav>

            {/* Right Controls: Quote CTA + Studio Index Menu */}
            <div className="flex items-center gap-2.5">
              <MagneticButton strength={0.2} className="hidden sm:block">
                <button
                  onClick={() => {
                    sounds.playClick();
                    onOpenQuoteModal();
                  }}
                  onMouseEnter={() => sounds.playHover()}
                  className="violet-glow-btn btn-shimmer inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl font-heading text-xs uppercase tracking-wider font-bold text-white cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Start Project</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </MagneticButton>

              <button
                onClick={onOpenQuoteModal}
                className="sm:hidden text-[11px] font-heading font-bold uppercase tracking-wider px-3 py-2 rounded-xl bg-[#7C5CFF] text-white"
              >
                Quote
              </button>

              <button
                onClick={() => {
                  sounds.playClick();
                  setMenuOpen(!menuOpen);
                }}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/[0.05] hover:bg-white/[0.12] border border-white/12 text-white text-xs font-mono uppercase tracking-wider transition-all cursor-pointer"
                aria-label="Toggle Studio Index Menu"
              >
                <span className="hidden md:inline">{menuOpen ? "Close" : "Index"}</span>
                {menuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Fullscreen Creative Studio Index Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
            animate={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }}
            exit={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-50 bg-[#040409]/98 backdrop-blur-3xl overflow-y-auto flex flex-col justify-between px-6 sm:px-12 py-8"
          >
            {/* Top Header inside Overlay */}
            <div className="max-w-7xl w-full mx-auto flex items-center justify-between pb-6 border-b border-white/10">
              <Logo size="md" glow={true} />
              <button
                onClick={() => setMenuOpen(false)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white text-black font-mono text-xs font-bold uppercase tracking-widest hover:bg-[#7C5CFF] hover:text-white transition-colors cursor-pointer"
              >
                <span>Close</span>
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Oversized Numbered Studio Links */}
            <div className="max-w-7xl w-full mx-auto grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-3 my-8">
              {fullIndexLinks.map((item) => (
                <a
                  key={item.num}
                  href={item.href}
                  onClick={() => {
                    sounds.playClick();
                    setMenuOpen(false);
                  }}
                  className="group py-4 border-b border-white/[0.08] hover:border-[#7C5CFF]/60 flex items-center justify-between gap-4 transition-all"
                >
                  <div className="flex items-baseline gap-4 sm:gap-6">
                    <span className="font-mono text-xs sm:text-sm text-[#7C5CFF] font-bold">
                      {item.num}
                    </span>
                    <div>
                      <div className="font-display text-xl sm:text-3xl font-bold text-white group-hover:text-[#00F0FF] group-hover:translate-x-2 transition-all">
                        {item.name}
                      </div>
                      <div className="text-xs font-mono text-zinc-400 mt-0.5">
                        {item.sub}
                      </div>
                    </div>
                  </div>
                  <ArrowUpRight className="w-5 h-5 text-zinc-500 group-hover:text-white group-hover:rotate-45 transition-all shrink-0" />
                </a>
              ))}
            </div>

            {/* Bottom Studio Contact Strip */}
            <div className="max-w-7xl w-full mx-auto pt-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs font-mono text-zinc-400">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#00F0FF]" />
                <span>Mumbai & Pan-India Remote • Global Delivery</span>
              </div>
              <div className="flex flex-wrap items-center gap-4">
                <a
                  href="https://wa.me/919580849709"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-emerald-400 hover:underline"
                >
                  WhatsApp: +91 95808 49709
                </a>
                <a
                  href="mailto:techlifatechnologiesint@gmail.com"
                  className="text-white hover:underline inline-flex items-center gap-1.5"
                >
                  <Mail className="w-3.5 h-3.5 text-[#7C5CFF]" />
                  <span>techlifatechnologiesint@gmail.com</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
