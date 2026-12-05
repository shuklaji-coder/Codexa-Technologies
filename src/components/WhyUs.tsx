"use client";

import { whyChooseUsData, statsData } from "@/data/agencyData";
import {
  Zap,
  Layers,
  Smartphone,
  TrendingUp,
  BadgePercent,
  Headphones,
  Sparkles,
} from "lucide-react";
import { motion } from "framer-motion";
import CounterNumber from "./animations/CounterNumber";
import TiltCard from "./animations/TiltCard";
import { ScrollParallax } from "./animations/ScrollChoreography";

export default function WhyUs() {
  const getIcon = (icon: string) => {
    switch (icon) {
      case "Zap":
        return <Zap className="w-5 h-5 text-[#8B6CFF]" />;
      case "Layers":
        return <Layers className="w-5 h-5 text-[#8B6CFF]" />;
      case "Smartphone":
        return <Smartphone className="w-5 h-5 text-[#8B6CFF]" />;
      case "TrendingUp":
        return <TrendingUp className="w-5 h-5 text-[#8B6CFF]" />;
      case "BadgePercent":
        return <BadgePercent className="w-5 h-5 text-[#8B6CFF]" />;
      case "Headphones":
        return <Headphones className="w-5 h-5 text-[#8B6CFF]" />;
      default:
        return <Sparkles className="w-5 h-5 text-[#8B6CFF]" />;
    }
  };

  return (
    <section id="why-us" className="relative py-24 sm:py-32 border-t border-white/[0.08]">
      {/* Subtle Background Glow */}
      <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-[#7C5CFF]/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Editorial Left-Right Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14 sm:mb-16 pb-8 border-b border-white/[0.08]">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.25em] text-[#A28BFF] mb-3.5">
              <span className="w-6 h-[1px] bg-[#A28BFF]" />
              <span>04 // THE TECHLIFA ADVANTAGE</span>
            </div>

            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-white uppercase leading-[1.02]"
            >
              Built for{" "}
              <span className="text-silver-violet">High-Velocity Brands.</span>
            </motion.h2>
          </div>

          <p className="text-xs sm:text-sm text-[#A4A6BA] leading-relaxed max-w-md">
            Most agencies deliver slow WordPress templates with endless delays. We engineer bespoke 3D digital products designed to scale from Day 1.
          </p>
        </div>

        {/* Architectural Kinetic Telemetry Numbers with Opposing Scroll Parallax */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-16">
          {statsData.map((stat, idx) => (
            <ScrollParallax key={idx} offset={idx % 2 === 0 ? 18 : -18}>
              <motion.div
                initial={{ opacity: 0, scale: 0.94 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
              >
                <TiltCard maxTilt={6} glare={true}>
                  <div className="glass-card p-6 sm:p-8 rounded-3xl flex flex-col items-start text-left group">
                    <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest mb-3">
                      METRIC 0{idx + 1}
                    </span>
                    <div className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold text-silver-violet mb-2 group-hover:scale-105 transition-transform origin-left">
                      <CounterNumber value={stat.value} />
                    </div>
                    <div className="font-heading text-sm sm:text-base font-bold text-white mb-0.5">
                      {stat.label}
                    </div>
                    <div className="text-[11px] text-[#A4A6BA] font-mono">
                      {stat.helper}
                    </div>
                  </div>
                </TiltCard>
              </motion.div>
            </ScrollParallax>
          ))}
        </div>

        {/* 6 Core Pillars Grid with 3D Tilt */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {whyChooseUsData.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
            >
              <TiltCard maxTilt={7} glare={true} className="h-full">
                <div className="p-6 sm:p-7 rounded-2xl bg-white/[0.02] border border-white/[0.07] hover:border-violet-500/50 hover:bg-white/[0.04] transition-all duration-300 flex flex-col items-start h-full group">
                  <div className="p-3 rounded-xl bg-violet-500/10 border border-violet-500/20 group-hover:bg-violet-500/25 group-hover:border-violet-500/60 group-hover:scale-110 transition-all mb-5">
                    {getIcon(item.icon)}
                  </div>
                  <h3 className="font-heading text-lg sm:text-xl font-bold text-white mb-2.5 group-hover:text-silver-light">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#A1A1B5] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
