"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, Star, Sparkles, Play } from "lucide-react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import CreativeAtelier3D from "./animations/CreativeAtelier3D";
import MagneticButton from "./animations/MagneticButton";
import CounterNumber from "./animations/CounterNumber";
import BorderBeam from "./animations/BorderBeam";
import TiltCard from "./animations/TiltCard";
import SpotlightCard from "./animations/SpotlightCard";
import { ScrollVelocityRibbon } from "./animations/ScrollChoreography";
import { projectsData } from "@/data/projectsData";
import { sounds } from "@/utils/soundEffects";

interface HeroProps {
  onOpenQuoteModal: () => void;
}

const ROTATING_WORDS = [
  "3D Websites",
  "Mobile Apps",
  "SaaS Cores",
  "Flagship UI",
];

const HERO_TICKER = [
  "NEXT.JS 14 ARCHITECTURE",
  "INTERACTIVE 3D WEBGL",
  "ANDROID & IOS PLAY STORE APPS",
  "ZERO-SURGE MOBILITY SYSTEMS",
  "60 FPS MOTION DESIGN",
  "DIRECT ARCHITECT ACCESS",
];

export default function Hero({ onOpenQuoteModal }: HeroProps) {
  const [wordIndex, setWordIndex] = useState(0);
  const [reelIndex, setReelIndex] = useState(0);
  const heroRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const headlineY = useTransform(scrollYProgress, [0, 1], [0, -50]);
  const bentoY = useTransform(scrollYProgress, [0, 1], [0, 36]);

  useEffect(() => {
    const wordTimer = setInterval(() => {
      setWordIndex((prev) => (prev + 1) % ROTATING_WORDS.length);
    }, 2600);
    return () => clearInterval(wordTimer);
  }, []);

  useEffect(() => {
    const reelTimer = setInterval(() => {
      setReelIndex((prev) => (prev + 1) % projectsData.length);
    }, 5500);
    return () => clearInterval(reelTimer);
  }, []);

  const activeReel = projectsData[reelIndex] || projectsData[0];

  return (
    <section
      ref={heroRef}
      className="relative pt-28 sm:pt-32 pb-0 overflow-hidden flex flex-col justify-between"
    >
      {/* Breathing Atmospheric Glows */}
      <motion.div
        animate={{ scale: [1, 1.1, 1], opacity: [0.16, 0.24, 0.16] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-48 left-1/2 -translate-x-1/2 w-[780px] h-[460px] bg-[#7C5CFF] rounded-full blur-[175px] pointer-events-none"
      />
      <motion.div
        animate={{ scale: [1, 1.12, 1], opacity: [0.08, 0.15, 0.08], x: [0, 24, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute top-[28%] right-[-8%] w-[460px] h-[460px] bg-[#00F0FF] rounded-full blur-[160px] pointer-events-none"
      />
      <div className="absolute inset-0 bg-cyber-grid opacity-55 pointer-events-none [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_80%)]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        {/* ==================== 1. CENTERED COMMAND HEADLINE ==================== */}
        <motion.div
          style={{ y: headlineY }}
          className="flex flex-col items-center text-center max-w-4xl mx-auto pt-4 sm:pt-6"
        >
          {/* Floating Status Pill */}
          <motion.div
            initial={{ opacity: 0, y: -14, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#090912]/90 border border-white/[0.1] backdrop-blur-md mb-7 shadow-[0_10px_30px_rgba(0,0,0,0.6)]"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00F0FF] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#00F0FF]" />
            </span>
            <span className="text-[10.5px] sm:text-xs font-mono uppercase tracking-[0.2em] text-[#F5F3EE]">
              Techlifa Creative Engineering Studio
            </span>
            <span className="hidden sm:inline text-[#6B6B82]">•</span>
            <span className="hidden sm:inline text-[10.5px] font-mono text-[#E2C792]">
              2 Slots Open
            </span>
          </motion.div>

          {/* Monumental Display Title with Animated Morphing Slot Word */}
          <h1 className="font-heading text-4xl xs:text-5xl sm:text-6xl lg:text-[4.5rem] font-bold tracking-[-0.035em] text-[#F5F3EE] leading-[1.03]">
            <span className="block overflow-hidden">
              <motion.span
                initial={{ y: "110%", opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                transition={{ duration: 0.65, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="block"
              >
                We engineer next-gen
              </motion.span>
            </span>

            <span className="flex flex-wrap items-center justify-center gap-x-3 sm:gap-x-4 mt-1">
              <span className="relative inline-flex h-[1.15em] overflow-hidden align-bottom px-1">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={ROTATING_WORDS[wordIndex]}
                    initial={{ y: "100%", opacity: 0, filter: "blur(6px)" }}
                    animate={{ y: "0%", opacity: 1, filter: "blur(0px)" }}
                    exit={{ y: "-100%", opacity: 0, filter: "blur(6px)" }}
                    transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                    className="inline-block text-violet-gradient font-display font-extrabold"
                  >
                    {ROTATING_WORDS[wordIndex]}
                  </motion.span>
                </AnimatePresence>
              </span>

              <motion.span
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="text-champagne-gradient"
              >
                that scale.
              </motion.span>
            </span>
          </h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 text-sm sm:text-base md:text-lg text-[#A4A6BA] leading-relaxed max-w-2xl"
          >
            From high-velocity Next.js flagships and interactive 3D web stages to Play Store mobile apps—crafted directly by senior software architects.
          </motion.p>

          {/* Centered Dual Magnetic CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.36, ease: [0.16, 1, 0.3, 1] }}
            className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3.5 w-full sm:w-auto"
          >
            <MagneticButton strength={0.22} className="w-full sm:w-auto">
              <button
                type="button"
                onClick={() => {
                  sounds.playClick();
                  onOpenQuoteModal();
                }}
                onMouseEnter={() => sounds.playHover()}
                className="violet-glow-btn btn-shimmer w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-2xl font-heading text-xs sm:text-sm uppercase tracking-wider font-semibold text-white cursor-pointer group"
              >
                <Sparkles className="w-4 h-4 text-[#00F0FF]" />
                <span>Send Enquiry</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </MagneticButton>

            <MagneticButton strength={0.22} className="w-full sm:w-auto">
              <a
                href="#work"
                onClick={() => sounds.playClick()}
                onMouseEnter={() => sounds.playHover()}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl font-heading text-xs sm:text-sm uppercase tracking-wider font-medium text-[#F5F3EE] bg-[#090912]/90 hover:bg-[#10101D] border border-white/[0.1] hover:border-[#7C5CFF]/50 transition-all cursor-pointer group"
              >
                <span>Explore Selected Works</span>
                <ArrowUpRight className="w-4 h-4 text-[#00F0FF] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
            </MagneticButton>
          </motion.div>
        </motion.div>

        {/* ==================== 2. 3-COLUMN INTERACTIVE BENTO COMMAND STAGE ==================== */}
        <motion.div
          style={{ y: bentoY }}
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.42, ease: [0.16, 1, 0.3, 1] }}
          className="mt-12 sm:mt-16 grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch"
        >
          {/* Tile 1 (5 Cols): Interactive 3D WebGL Monolith */}
          <div className="lg:col-span-5 flex">
            <SpotlightCard
              spotlightColor="rgba(124, 92, 255, 0.18)"
              spotlightSize={380}
              className="glass-card rounded-3xl p-3.5 sm:p-4 w-full relative overflow-hidden flex flex-col justify-between"
            >
              <BorderBeam size={220} duration={9} colorFrom="#7C5CFF" colorTo="#00F0FF" />

              <div className="flex items-center justify-between px-2 pb-2 border-b border-white/[0.06] relative z-10">
                <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#6B6B82]">
                  01 // Interactive 3D Desk
                </span>
                <span className="inline-flex items-center gap-1.5 text-[10px] font-mono text-[#00F0FF]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#00F0FF] animate-pulse" />
                  <span>WebGL 60 FPS</span>
                </span>
              </div>

              <div className="relative z-10 my-auto">
                <CreativeAtelier3D />
              </div>
            </SpotlightCard>
          </div>

          {/* Tile 2 (4 Cols): Live Shipped Showreel Player */}
          <div className="lg:col-span-4 flex">
            <TiltCard maxTilt={4} glare={true} className="w-full flex">
              <SpotlightCard
                spotlightColor="rgba(0, 240, 255, 0.14)"
                spotlightSize={340}
                className="glass-card rounded-3xl p-4 sm:p-5 w-full flex flex-col justify-between relative overflow-hidden"
              >
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#A28BFF]">
                    02 // Live Builds
                  </span>
                  <div className="flex items-center gap-1">
                    {projectsData.map((p, idx) => (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => {
                          sounds.playClick();
                          setReelIndex(idx);
                        }}
                        className={`px-2 py-0.5 rounded-md text-[10px] font-mono transition-colors cursor-pointer ${
                          idx === reelIndex
                            ? "bg-[#7C5CFF] text-white font-semibold"
                            : "bg-[#030307] text-[#6B6B82] hover:text-[#F5F3EE]"
                        }`}
                      >
                        {p.shortName}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Live Video Preview Window */}
                <a
                  href="#work"
                  className="relative rounded-2xl overflow-hidden bg-[#030307] border border-white/[0.08] aspect-[16/10] block group"
                >
                  <AnimatePresence mode="wait">
                    <motion.video
                      key={activeReel.id}
                      initial={{ opacity: 0.4, scale: 1.03 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0.4 }}
                      transition={{ duration: 0.35 }}
                      src={activeReel.videoSrc}
                      autoPlay
                      loop
                      muted
                      playsInline
                      className="w-full h-full object-cover"
                    />
                  </AnimatePresence>

                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                    <div>
                      <div className="text-xs font-heading font-bold text-white">
                        {activeReel.name}
                      </div>
                      <div className="text-[10px] font-mono text-[#00F0FF]">
                        {activeReel.pillBadge}
                      </div>
                    </div>
                    <div className="w-8 h-8 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white group-hover:bg-[#7C5CFF] transition-colors">
                      <Play className="w-3.5 h-3.5 ml-0.5" />
                    </div>
                  </div>
                </a>

                {/* Bottom Active Reel Stat Strip */}
                <div className="grid grid-cols-2 gap-2.5 mt-3.5 pt-3.5 border-t border-white/[0.07]">
                  <div>
                    <div className="font-heading text-lg font-bold text-[#E2C792]">
                      {activeReel.impactStats[0]?.stat}
                    </div>
                    <div className="text-[10px] font-mono text-[#6B6B82]">
                      {activeReel.impactStats[0]?.label}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-heading text-lg font-bold text-[#F5F3EE]">
                      {activeReel.impactStats[1]?.stat}
                    </div>
                    <div className="text-[10px] font-mono text-[#6B6B82]">
                      {activeReel.impactStats[1]?.label}
                    </div>
                  </div>
                </div>
              </SpotlightCard>
            </TiltCard>
          </div>

          {/* Tile 3 (3 Cols): Stacked Telemetry + Direct Founder Card */}
          <div className="lg:col-span-3 flex flex-col gap-5">
            {/* Telemetry Card */}
            <motion.div
              whileHover={{ y: -3 }}
              className="glass-card rounded-3xl p-5 flex-1 flex flex-col justify-between relative overflow-hidden"
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#6B6B82]">
                  03 // Studio Velocity
                </span>
                <span className="inline-flex items-center gap-1 text-[10px] font-mono text-[#E2C792]">
                  <Star className="w-3 h-3 fill-[#E2C792]" />
                  <span>5.0</span>
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 my-4">
                <div>
                  <div className="font-heading text-3xl font-bold text-[#F5F3EE]">
                    <CounterNumber value="50+" />
                  </div>
                  <div className="text-[10px] font-mono text-[#A4A6BA] uppercase mt-0.5">
                    Shipped
                  </div>
                </div>
                <div>
                  <div className="font-heading text-3xl font-bold text-[#00F0FF]">
                    <CounterNumber value="99+" />
                  </div>
                  <div className="text-[10px] font-mono text-[#A4A6BA] uppercase mt-0.5">
                    Lighthouse
                  </div>
                </div>
              </div>

              {/* Animated Pulse Waveform */}
              <div className="flex items-end gap-1.5 h-8 pt-2 border-t border-white/[0.06]">
                {[38, 65, 50, 88, 72, 95, 60, 82, 100, 74].map((h, i) => (
                  <motion.span
                    key={i}
                    animate={{ height: [`${h * 0.55}%`, `${h}%`, `${h * 0.65}%`] }}
                    transition={{
                      duration: 1.8,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: i * 0.12,
                    }}
                    className="flex-1 rounded-full bg-gradient-to-t from-[#7C5CFF] to-[#00F0FF] opacity-80"
                  />
                ))}
              </div>
            </motion.div>

            {/* Direct Architect Quick Card */}
            <motion.button
              type="button"
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.99 }}
              onClick={() => {
                sounds.playClick();
                onOpenQuoteModal();
              }}
              className="glass-card rounded-3xl p-5 text-left flex flex-col justify-between cursor-pointer group"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="relative w-11 h-11 rounded-2xl overflow-hidden border border-[#E2C792]/40 shrink-0 bg-[#030307]">
                  <Image
                    src="/founder.png"
                    alt="Rohan Shukla"
                    width={48}
                    height={48}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <div className="text-sm font-heading font-bold text-[#F5F3EE]">
                    Rohan Shukla
                  </div>
                  <div className="inline-flex items-center gap-1.5 text-[10.5px] font-mono text-[#00F0FF]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#00F0FF] animate-pulse" />
                    <span>Lead Architect Online</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-white/[0.07] text-xs font-mono text-[#A28BFF] group-hover:text-[#F5F3EE] transition-colors">
                <span>Tap to Send Enquiry</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </motion.button>
          </div>
        </motion.div>
      </div>

      {/* ==================== 3. SCROLL-VELOCITY KINETIC MARQUEE RIBBON ==================== */}
      <div className="relative z-10 w-full border-y border-white/[0.08] bg-[#07070E]/85 backdrop-blur-md py-3.5 overflow-hidden mt-14">
        <ScrollVelocityRibbon baseVelocity={-2.5}>
          <div className="flex items-center gap-9 pr-9">
            {[...HERO_TICKER, ...HERO_TICKER, ...HERO_TICKER].map((item, i) => (
              <div key={i} className="flex items-center gap-9 shrink-0">
                <span className="font-mono text-[11px] sm:text-xs font-semibold tracking-[0.22em] text-[#D1D1DE] uppercase">
                  {item}
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#7C5CFF]" />
              </div>
            ))}
          </div>
        </ScrollVelocityRibbon>
      </div>
    </section>
  );
}
