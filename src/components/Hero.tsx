"use client";

import { useRef, useState } from "react";
import { ArrowRight, ArrowUpRight, Bot, Box, Code, ShieldCheck, Star, Zap } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";
import CreativeAtelier3D from "./animations/CreativeAtelier3D";
import Robot3DCanvas from "./animations/Robot3DCanvas";
import MagneticButton from "./animations/MagneticButton";
import { ScrollVelocityRibbon } from "./animations/ScrollChoreography";
import { sounds } from "@/utils/soundEffects";

interface HeroProps {
  onOpenQuoteModal: () => void;
}

const STUDIO_TICKER = [
  "3D WEBGL EXPERIENCES",
  "NEXT.JS FLAGSHIP SITES",
  "FLUTTER & NATIVE APPS",
  "CUSTOM SAAS PLATFORMS",
  "INTERACTIVE 3D MOTION",
  "HIGH-CONVERSION UI/UX",
];

export default function Hero({ onOpenQuoteModal }: HeroProps) {
  const [stageMode, setStageMode] = useState<"sculpture" | "robot">("sculpture");
  const heroRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  // 3D Scroll-Linked Parallax Separation as user scrolls past Hero
  const textParallaxY = useTransform(scrollYProgress, [0, 1], [0, -70]);
  const textParallaxOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0.25]);
  const stageParallaxY = useTransform(scrollYProgress, [0, 1], [0, 55]);
  const stageParallaxScale = useTransform(scrollYProgress, [0, 1], [1, 0.93]);

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen pt-24 sm:pt-28 pb-0 flex flex-col justify-between overflow-hidden"
    >
      {/* Deep Architectural Lighting */}
      <div className="absolute -top-40 left-1/4 w-[650px] h-[550px] bg-[#7C5CFF]/18 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute top-1/3 right-0 w-[480px] h-[480px] bg-[#00F0FF]/10 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute inset-0 bg-cyber-grid opacity-30 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full my-auto py-8 sm:py-12">
        {/* Top Architectural Metadata Row */}
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex flex-wrap items-center justify-between gap-3 pb-6 mb-8 border-b border-white/[0.08]"
        >
          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/12 backdrop-blur-md">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00F0FF] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#00F0FF]" />
              </span>
              <span className="text-[10px] sm:text-xs font-mono uppercase tracking-widest text-white">
                Techlifa Creative Studio
              </span>
            </div>

            <span className="hidden sm:inline-block text-[11px] font-mono uppercase tracking-widest text-zinc-400">
              MUMBAI & PAN-INDIA REMOTE // EST. 2021
            </span>
          </div>

          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-[10px] sm:text-[11px] font-mono">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span>Q4 BOOKINGS OPEN • 2 SLOTS LEFT</span>
          </div>
        </motion.div>

        {/* Main Asymmetric 12-Col Creative Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Column: Expressive Creative Display Copy with Scroll Parallax */}
          <motion.div
            style={{ y: textParallaxY, opacity: textParallaxOpacity }}
            className="lg:col-span-7 min-w-0 w-full flex flex-col items-start text-left"
          >
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08 }}
              className="w-full max-w-full"
            >
              <span className="font-mono text-[10.5px] sm:text-xs uppercase tracking-[0.24em] text-[#A28BFF] block mb-4">
                [ 00 // DIGITAL ARCHITECTURE & 3D MOTION ]
              </span>

              <h1 className="font-display text-[2.1rem] xs:text-[2.65rem] sm:text-[3.35rem] md:text-[3.8rem] lg:text-[3.1rem] xl:text-[3.85rem] font-extrabold tracking-tight text-white leading-[1.0] uppercase">
                WE CRAFT
                <span className="block text-silver-violet py-1">
                  NEXT-GEN
                </span>
                <span className="inline-flex flex-wrap items-baseline gap-x-3 sm:gap-x-4">
                  <span>3D WEB &amp;</span>
                  <span className="font-heading text-outline-studio">APPS.</span>
                </span>
              </h1>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-6 text-sm sm:text-base md:text-lg text-[#A4A6BA] leading-relaxed max-w-xl"
            >
              A creative engineering studio crafting interactive 3D websites, high-velocity Next.js flagships, and native iOS & Android apps that make ambitious companies impossible to ignore.
            </motion.p>

            {/* Primary Magnetic CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 w-full sm:w-auto"
            >
              <MagneticButton strength={0.22} className="w-full sm:w-auto">
                <button
                  onClick={() => {
                    sounds.playClick();
                    onOpenQuoteModal();
                  }}
                  onMouseEnter={() => sounds.playHover()}
                  className="violet-glow-btn btn-shimmer w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-2xl font-heading text-xs sm:text-sm uppercase tracking-wider font-bold text-white cursor-pointer group"
                >
                  <span>Start Your Project</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </MagneticButton>

              <MagneticButton strength={0.22} className="w-full sm:w-auto">
                <a
                  href="#work"
                  onClick={() => sounds.playClick()}
                  onMouseEnter={() => sounds.playHover()}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 rounded-2xl font-heading text-xs sm:text-sm uppercase tracking-wider font-semibold text-white bg-white/[0.04] hover:bg-white/[0.1] border border-white/15 hover:border-[#00F0FF]/50 transition-all duration-300 cursor-pointer group"
                >
                  <span>Explore Selected Works</span>
                  <ArrowUpRight className="w-4 h-4 text-[#00F0FF] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </a>
              </MagneticButton>
            </motion.div>

            {/* Studio Proof Strip */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="mt-8 pt-5 border-t border-white/[0.08] w-full flex flex-wrap items-center gap-x-5 gap-y-2 text-[11px] font-mono text-zinc-300"
            >
              <div className="flex items-center gap-1.5 text-white">
                <div className="flex text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3 h-3 fill-amber-400" />
                  ))}
                </div>
                <span>5.0 RATED STUDIO</span>
              </div>
              <span className="text-white/20">/</span>
              <div className="flex items-center gap-1.5">
                <Zap className="w-3.5 h-3.5 text-[#00F0FF]" />
                <span>50+ PRODUCTION LAUNCHES</span>
              </div>
              <span className="text-white/20">/</span>
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-[#A28BFF]" />
                <span>LIGHTHOUSE 99+</span>
              </div>
              <span className="text-white/20">/</span>
              <div className="flex items-center gap-1.5">
                <Code className="w-3.5 h-3.5 text-[#E2C792]" />
                <span>60 FPS WEBGL</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column: Interactive 3D Stage (Sculpture <-> AI Bot Mode Switcher) */}
          <motion.div
            style={{ y: stageParallaxY, scale: stageParallaxScale }}
            className="lg:col-span-5 flex flex-col items-center relative w-full"
          >
            <div className="w-full rounded-3xl bg-white/[0.02] border border-white/[0.09] backdrop-blur-xl p-3 sm:p-4 relative overflow-hidden shadow-[0_30px_80px_rgba(0,0,0,0.75)]">
              {/* Top Mode Switcher Bar */}
              <div className="flex items-center justify-between gap-2 pb-2 mb-1 border-b border-white/[0.07] relative z-20">
                <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-400 pl-2">
                  LIVE WEBGL STAGE
                </span>
                <div className="inline-flex items-center p-1 rounded-xl bg-black/50 border border-white/10">
                  <button
                    type="button"
                    onClick={() => {
                      sounds.playClick();
                      setStageMode("sculpture");
                    }}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[10px] font-mono uppercase tracking-wider transition-all cursor-pointer ${
                      stageMode === "sculpture"
                        ? "bg-[#7C5CFF] text-white shadow-[0_0_15px_rgba(124,92,255,0.6)]"
                        : "text-zinc-400 hover:text-white"
                    }`}
                  >
                    <Box className="w-3 h-3" />
                    <span>Dev Studio 3D</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      sounds.playClick();
                      setStageMode("robot");
                    }}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[10px] font-mono uppercase tracking-wider transition-all cursor-pointer ${
                      stageMode === "robot"
                        ? "bg-[#00F0FF] text-black font-bold shadow-[0_0_15px_rgba(0,240,255,0.6)]"
                        : "text-zinc-400 hover:text-white"
                    }`}
                  >
                    <Bot className="w-3 h-3" />
                    <span>AI Companion</span>
                  </button>
                </div>
              </div>

              {/* Active 3D Canvas */}
              <div className="relative w-full">
                {stageMode === "sculpture" ? <CreativeAtelier3D /> : <Robot3DCanvas />}
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Scroll-Velocity Reactive Creative Agency Marquee Strip */}
      <div className="relative z-10 w-full border-y border-white/[0.08] bg-[#06060E]/80 backdrop-blur-md py-3.5 overflow-hidden mt-8">
        <ScrollVelocityRibbon baseVelocity={-2.8}>
          <div className="flex items-center gap-10 pr-10">
            {[...STUDIO_TICKER, ...STUDIO_TICKER, ...STUDIO_TICKER, ...STUDIO_TICKER].map((item, i) => (
              <div key={i} className="flex items-center gap-10 shrink-0">
                <span className="font-display text-xs sm:text-sm font-bold tracking-[0.22em] text-zinc-200 uppercase">
                  {item}
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#00F0FF]" />
              </div>
            ))}
          </div>
        </ScrollVelocityRibbon>
      </div>
    </section>
  );
}
