"use client";

import { useState, useEffect } from "react";
import Logo from "./Logo";
import { Menu, X, ArrowUpRight, Mail, MapPin } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import MagneticButton from "./animations/MagneticButton";
import { sounds } from "@/utils/soundEffects";

interface NavbarProps {
  onOpenQuoteModal: () => void;
}

const QUICK_LINKS = [
  { name: "Work", href: "#work" },
  { name: "Apps", href: "#apps" },
  { name: "Capabilities", href: "#services" },
  { name: "Process", href: "#process" },
  { name: "Pricing", href: "#pricing" },
  { name: "Contact", href: "#contact" },
];

const FULL_INDEX_LINKS = [
  { num: "01", name: "Selected Works", sub: "ChaloJi, MITS Sadhana & Cafewala", href: "#work" },
  { num: "02", name: "Mobile Ecosystem", sub: "Live Android & iOS Production Suite", href: "#apps" },
  { num: "03", name: "Capabilities & Stack", sub: "Web Flagships, Apps, 3D & Full-Stack", href: "#services" },
  { num: "04", name: "Process & Architect", sub: "Delivery Protocol & Rohan Shukla", href: "#process" },
  { num: "05", name: "Investment Plans", sub: "Fixed Milestone Packages", href: "#pricing" },
  { num: "06", name: "Client Proof & FAQ", sub: "Video Endorsements & Technical Answers", href: "#testimonials" },
  { num: "07", name: "Initiate Project", sub: "Mumbai Studio • Direct Engineer Access", href: "#contact" },
];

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
                ? "bg-[#07070F]/88 backdrop-blur-2xl border border-white/[0.1] shadow-[0_20px_50px_rgba(0,0,0,0.8)]"
                : "bg-[#090912]/55 backdrop-blur-md border border-white/[0.06]"
            }`}
          >
            {/* Brand + Live Mumbai IST Badge */}
            <div className="flex items-center gap-4">
              <Logo size="sm" glow={false} />
              <div className="hidden xl:flex items-center gap-2 pl-4 border-l border-white/[0.08] text-[10px] font-mono tracking-wider text-[#6B6B82]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#00F0FF]" />
                <span>MUM • {istTime} IST</span>
              </div>
            </div>

            {/* Architectural Nav Links */}
            <nav className="hidden lg:flex items-center gap-0.5">
              {QUICK_LINKS.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onMouseEnter={() => sounds.playHover()}
                  className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#A4A6BA] hover:text-[#F5F3EE] px-3.5 py-2 rounded-xl transition-colors hover:bg-white/[0.04]"
                >
                  {link.name}
                </a>
              ))}
            </nav>

            {/* Right Controls */}
            <div className="flex items-center gap-2.5">
              <MagneticButton strength={0.18} className="hidden sm:block">
                <button
                  onClick={() => {
                    sounds.playClick();
                    onOpenQuoteModal();
                  }}
                  onMouseEnter={() => sounds.playHover()}
                  className="violet-glow-btn btn-shimmer inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl font-heading text-xs uppercase tracking-wider font-semibold text-white cursor-pointer"
                >
                  <span>Send Enquiry</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </MagneticButton>

              <button
                onClick={onOpenQuoteModal}
                className="sm:hidden text-[11px] font-heading font-semibold uppercase tracking-wider px-3.5 py-2 rounded-xl bg-[#7C5CFF] text-white"
              >
                Enquiry
              </button>

              <button
                onClick={() => {
                  sounds.playClick();
                  setMenuOpen(!menuOpen);
                }}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.09] text-[#F5F3EE] text-[11px] font-mono uppercase tracking-wider transition-colors cursor-pointer"
                aria-label="Toggle Studio Index Menu"
              >
                <span className="hidden md:inline">{menuOpen ? "Close" : "Index"}</span>
                {menuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Fullscreen Studio Index Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
            animate={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }}
            exit={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-50 bg-[#030307]/98 backdrop-blur-3xl overflow-y-auto flex flex-col justify-between px-6 sm:px-12 py-8"
          >
            <div className="max-w-7xl w-full mx-auto flex items-center justify-between pb-6 border-b border-white/[0.08]">
              <Logo size="md" glow={false} />
              <button
                onClick={() => setMenuOpen(false)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#F5F3EE] text-[#030307] font-mono text-xs font-bold uppercase tracking-widest hover:bg-[#7C5CFF] hover:text-white transition-colors cursor-pointer"
              >
                <span>Close</span>
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="max-w-7xl w-full mx-auto grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-2 my-8">
              {FULL_INDEX_LINKS.map((item) => (
                <a
                  key={item.num}
                  href={item.href}
                  onClick={() => {
                    sounds.playClick();
                    setMenuOpen(false);
                  }}
                  className="group py-4 border-b border-white/[0.07] hover:border-[#7C5CFF]/50 flex items-center justify-between gap-4 transition-colors"
                >
                  <div className="flex items-baseline gap-4 sm:gap-6">
                    <span className="font-mono text-xs sm:text-sm text-[#E2C792]">
                      {item.num}
                    </span>
                    <div>
                      <div className="font-heading text-xl sm:text-3xl font-semibold text-[#F5F3EE] group-hover:text-[#A28BFF] group-hover:translate-x-1.5 transition-all">
                        {item.name}
                      </div>
                      <div className="text-xs font-mono text-[#6B6B82] mt-0.5">
                        {item.sub}
                      </div>
                    </div>
                  </div>
                  <ArrowUpRight className="w-5 h-5 text-[#6B6B82] group-hover:text-[#00F0FF] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
                </a>
              ))}
            </div>

            <div className="max-w-7xl w-full mx-auto pt-6 border-t border-white/[0.08] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs font-mono text-[#A4A6BA]">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#E2C792]" />
                <span>Mumbai & Pan-India Remote • Global Delivery</span>
              </div>
              <div className="flex flex-wrap items-center gap-5">
                <a
                  href="https://wa.me/919580849709"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#F5F3EE] hover:text-[#00F0FF] transition-colors"
                >
                  WhatsApp: +91 95808 49709
                </a>
                <a
                  href="mailto:techlifatechnologiesint@gmail.com"
                  className="text-[#F5F3EE] hover:text-[#A28BFF] transition-colors inline-flex items-center gap-1.5"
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
