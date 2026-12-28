"use client";

import { useRef } from "react";
import { ArrowRight, ArrowUpRight, Star, ChevronDown } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";
import CreativeAtelier3D from "./animations/CreativeAtelier3D";
import MagneticButton from "./animations/MagneticButton";
import CounterNumber from "./animations/CounterNumber";
import BorderBeam from "./animations/BorderBeam";
import { sounds } from "@/utils/soundEffects";

interface HeroProps {
  onOpenQuoteModal: () => void;
}

const PROOF_METRICS = [
  { value: "50+", label: "Production Launches" },
  { value: "4.9★", label: "ChaloJi Play Store", star: true },
  { value: "99+", label: "Lighthouse Vitals" },
  { value: "100%", label: "Code Ownership" },
];

export default function Hero({ onOpenQuoteModal }: HeroProps) {
  const heroRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const textParallaxY = useTransform(scrollYProgress, [0, 1], [0, -56]);
  const textParallaxOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.25]);
  const stageParallaxY = useTransform(scrollYProgress, [0, 1], [0, 44]);
  const stageParallaxScale = useTransform(scrollYProgress, [0, 1], [1, 0.95]);

  return (
    <section
      ref={heroRef}
      className="relative min-h-[94vh] pt-28 sm:pt-32 pb-14 sm:pb-20 flex flex-col justify-between overflow-hidden"
    >
      {/* Breathing Architectural Ambient Lighting */}
      <motion.div
        animate={{
          scale: [1, 1.08, 1],
          opacity: [0.14, 0.22, 0.14],
          x: [0, 20, 0],
        }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-44 left-[10%] w-[640px] h-[540px] bg-[#7C5CFF] rounded-full blur-[165px] pointer-events-none"
      />
      <motion.div
        animate={{
          scale: [1, 1.12, 1],
          opacity: [0.07, 0.13, 0.07],
          y: [0, -25, 0],
        }}
        transition={{ duration: 11, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
        className="absolute top-[24%] right-[-6%] w-[460px] h-[460px] bg-[#00F0FF] rounded-full blur-[155px] pointer-events-none"
      />
      <div className="absolute inset-0 bg-cyber-grid opacity-60 pointer-events-none [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_78%)]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full my-auto">
        {/* Top Studio Status Strip */}
        <motion.div
          initial={{ opacity: 0, y: -14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-wrap items-center justify-between gap-3 pb-6 mb-10 sm:mb-14 border-b border-white/[0.08]"
        >
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#090912] border border-white/[0.09] text-[10.5px] font-mono uppercase tracking-[0.18em] text-[#F5F3EE]">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00F0FF] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#00F0FF]" />
              </span>
              Techlifa Studio
            </span>
            <span className="hidden sm:inline-block text-[11px] font-mono uppercase tracking-[0.18em] text-[#6B6B82]">
              Mumbai &amp; Remote // Est. 2021
            </span>
          </div>

          <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.14em] text-[#E2C792]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#E2C792] animate-pulse" />
            <span>Accepting Select Builds • 2 Slots Open</span>
          </div>
        </motion.div>

        {/* Asymmetric 12-Col Editorial Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Masked Cinema Typography Reveal */}
          <motion.div
            style={{ y: textParallaxY, opacity: textParallaxOpacity }}
            className="lg:col-span-7 min-w-0 flex flex-col items-start text-left"
          >
            <div className="w-full">
              <motion.span
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#A28BFF] block mb-5"
              >
                Digital Product &amp; Creative Engineering
              </motion.span>

              <h1 className="font-heading text-4xl xs:text-[2.85rem] sm:text-6xl xl:text-[4.25rem] font-bold tracking-[-0.03em] text-[#F5F3EE] leading-[1.04]">
                <span className="block overflow-hidden">
                  <motion.span
                    initial={{ y: "110%", opacity: 0 }}
                    animate={{ y: "0%", opacity: 1 }}
                    transition={{ duration: 0.7, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                    className="block"
                  >
                    We engineer <span className="text-violet-gradient">flagship</span>
                  </motion.span>
                </span>
                <span className="block overflow-hidden">
                  <motion.span
                    initial={{ y: "110%", opacity: 0 }}
                    animate={{ y: "0%", opacity: 1 }}
                    transition={{ duration: 0.75, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
                    className="block"
                  >
                    web, mobile &amp; 3D{" "}
                    <span className="text-champagne-gradient font-display font-bold">
                      products.
                    </span>
                  </motion.span>
                </span>
              </h1>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="mt-6 text-base sm:text-lg text-[#A4A6BA] leading-relaxed max-w-xl"
            >
              From production Next.js platforms and interactive 3D web experiences to Play Store mobile ecosystems—built directly with senior software architects, zero agency bloat.
            </motion.p>

            {/* Primary & Secondary Magnetic Actions */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.36, ease: [0.16, 1, 0.3, 1] }}
              className="mt-9 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 w-full sm:w-auto"
            >
              <MagneticButton strength={0.2} className="w-full sm:w-auto">
                <button
                  onClick={() => {
                    sounds.playClick();
                    onOpenQuoteModal();
                  }}
                  onMouseEnter={() => sounds.playHover()}
                  className="violet-glow-btn btn-shimmer w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-2xl font-heading text-xs sm:text-sm uppercase tracking-wider font-semibold text-white cursor-pointer group"
                >
                  <span>Send Enquiry</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </MagneticButton>

              <MagneticButton strength={0.2} className="w-full sm:w-auto">
                <a
                  href="#work"
                  onClick={() => sounds.playClick()}
                  onMouseEnter={() => sounds.playHover()}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 rounded-2xl font-heading text-xs sm:text-sm uppercase tracking-wider font-medium text-[#F5F3EE] bg-[#090912] hover:bg-[#10101D] border border-white/[0.1] hover:border-[#7C5CFF]/50 transition-all duration-300 cursor-pointer group"
                >
                  <span>Selected Works</span>
                  <ArrowUpRight className="w-4 h-4 text-[#00F0FF] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </a>
              </MagneticButton>
            </motion.div>

            {/* Animated Counter Proof Bar */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="mt-12 pt-6 border-t border-white/[0.08] w-full grid grid-cols-2 sm:grid-cols-4 gap-6"
            >
              {PROOF_METRICS.map((item) => (
                <div key={item.label} className="flex flex-col group">
                  <div className="flex items-center gap-1.5 font-heading text-xl sm:text-2xl font-bold text-[#F5F3EE]">
                    {item.star ? (
                      <span>{item.value}</span>
                    ) : (
                      <CounterNumber value={item.value} />
                    )}
                    {item.star && (
                      <Star className="w-3.5 h-3.5 text-[#E2C792] fill-[#E2C792]" />
                    )}
                  </div>
                  <span className="text-[11px] font-mono text-[#6B6B82] group-hover:text-[#A4A6BA] transition-colors uppercase tracking-wider mt-0.5">
                    {item.label}
                  </span>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Column: Animated 3D Stage with BorderBeam */}
          <motion.div
            style={{ y: stageParallaxY, scale: stageParallaxScale }}
            initial={{ opacity: 0, scale: 0.92, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 relative w-full"
          >
            <div className="relative rounded-3xl bg-[#090912]/90 border border-white/[0.1] p-3 sm:p-4 overflow-hidden shadow-[0_32px_90px_-20px_rgba(0,0,0,0.9)]">
              <BorderBeam size={240} duration={9} colorFrom="#7C5CFF" colorTo="#00F0FF" />

              <div className="flex items-center justify-between px-3 py-2 mb-1 border-b border-white/[0.06] relative z-10">
                <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#6B6B82]">
                  Interactive 3D Stage
                </span>
                <span className="inline-flex items-center gap-1.5 text-[10px] font-mono text-[#A28BFF]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#00F0FF] animate-pulse" />
                  <span>WebGL 60 FPS</span>
                </span>
              </div>

              <div className="relative w-full z-10">
                <CreativeAtelier3D />
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Subtle Scroll Cue */}
      <motion.a
        href="#work"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9, duration: 0.6 }}
        className="hidden lg:inline-flex items-center gap-2 mx-auto mt-6 text-[10.5px] font-mono uppercase tracking-[0.2em] text-[#6B6B82] hover:text-[#F5F3EE] transition-colors relative z-10"
      >
        <span>Scroll to Explore</span>
        <motion.span
          animate={{ y: [0, 4, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown className="w-3.5 h-3.5 text-[#A28BFF]" />
        </motion.span>
      </motion.a>
    </section>
  );
}
