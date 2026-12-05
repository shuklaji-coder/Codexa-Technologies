"use client";

import { useState } from "react";
import { servicesData, ServiceItem } from "@/data/agencyData";
import {
  Globe,
  ShoppingCart,
  Code2,
  Smartphone,
  Palette,
  ShieldCheck,
  CheckCircle2,
  ArrowUpRight,
  Layers,
  Sparkles,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import TiltCard from "./animations/TiltCard";
import SpotlightCard from "./animations/SpotlightCard";
import { sounds } from "@/utils/soundEffects";

interface ServicesProps {
  onSelectService: (serviceName: string) => void;
}

export default function Services({ onSelectService }: ServicesProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeService = servicesData[activeIndex] || servicesData[0];

  const getIcon = (name: string, className = "w-5 h-5 text-[#00F0FF]") => {
    switch (name) {
      case "Globe":
        return <Globe className={className} />;
      case "ShoppingCart":
        return <ShoppingCart className={className} />;
      case "Code2":
        return <Code2 className={className} />;
      case "Smartphone":
        return <Smartphone className={className} />;
      case "Palette":
        return <Palette className={className} />;
      case "ShieldCheck":
        return <ShieldCheck className={className} />;
      default:
        return <Layers className={className} />;
    }
  };

  return (
    <section id="services" className="relative py-24 sm:py-32 border-t border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Sticky Left Editorial Manifesto + Active 3D Preview Card */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-7">
            <div>
              <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.25em] text-[#00F0FF] mb-4">
                <span className="w-6 h-[1px] bg-[#00F0FF]" />
                <span>01 // CAPABILITIES ATELIER</span>
              </div>

              <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-white uppercase leading-[1.02]">
                Code as Craft.{" "}
                <span className="text-silver-violet block mt-1">
                  Interfaces as Art.
                </span>
              </h2>

              <p className="mt-5 text-sm sm:text-base text-[#A4A6BA] leading-relaxed">
                We don’t assemble cookie-cutter templates. Every experience is engineered from scratch with WebGL depth, Next.js speed, and bespoke motion design.
              </p>
            </div>

            {/* Active Discipline Live 3D Inspector Card */}
            <TiltCard maxTilt={6} glare={true}>
              <SpotlightCard
                spotlightColor="rgba(124, 92, 255, 0.2)"
                spotlightSize={360}
                className="rounded-3xl"
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeService.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.25 }}
                    className="glass-card rounded-3xl p-6 sm:p-7 space-y-5 relative overflow-hidden"
                  >
                    <div className="flex items-center justify-between">
                      <div className="w-12 h-12 rounded-2xl bg-[#7C5CFF]/15 border border-[#7C5CFF]/35 flex items-center justify-center shadow-[0_0_25px_rgba(124,92,255,0.25)]">
                        {getIcon(activeService.iconName, "w-6 h-6 text-[#A28BFF]")}
                      </div>
                      <span className="text-[10px] font-mono uppercase tracking-widest px-3 py-1 rounded-full bg-white/[0.05] border border-white/10 text-[#00F0FF]">
                        {activeService.badge}
                      </span>
                    </div>

                    <div>
                      <div className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest mb-1">
                        DISCIPLINE 0{activeIndex + 1}
                      </div>
                      <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                        {activeService.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#A4A6BA] leading-relaxed mt-2">
                        {activeService.description}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-white/[0.08] grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {activeService.deliverables.map((item, idx) => (
                        <div key={idx} className="flex items-center gap-2 text-xs text-zinc-200">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#00F0FF] shrink-0" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>

                    <button
                      onClick={() => {
                        sounds.playClick();
                        onSelectService(activeService.title);
                      }}
                      className="w-full violet-glow-btn btn-shimmer py-3.5 px-5 rounded-xl font-heading text-xs uppercase tracking-wider font-bold text-white flex items-center justify-between cursor-pointer"
                    >
                      <span>Commission {activeService.title}</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                  </motion.div>
                </AnimatePresence>
              </SpotlightCard>
            </TiltCard>
          </div>

          {/* Right Column: Interactive Numbered Creative Disciplines Ledger */}
          <div className="lg:col-span-7 divide-y divide-white/[0.08] border-y border-white/[0.08]">
            {servicesData.map((service: ServiceItem, index: number) => {
              const isSelected = index === activeIndex;

              return (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.06 }}
                  onMouseEnter={() => {
                    if (!isSelected) {
                      sounds.playHover();
                      setActiveIndex(index);
                    }
                  }}
                  onClick={() => {
                    sounds.playClick();
                    setActiveIndex(index);
                  }}
                  className={`group py-6 sm:py-7 px-4 sm:px-6 transition-all duration-300 cursor-pointer relative ${
                    isSelected
                      ? "bg-white/[0.045]"
                      : "hover:bg-white/[0.02]"
                  }`}
                >
                  {/* Active Accent Indicator Bar */}
                  <div
                    className={`absolute left-0 top-0 bottom-0 w-[3px] transition-all duration-300 ${
                      isSelected
                        ? "bg-gradient-to-b from-[#7C5CFF] to-[#00F0FF] opacity-100"
                        : "opacity-0"
                    }`}
                  />

                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-4 sm:gap-6">
                      <span
                        className={`font-mono text-xs sm:text-sm font-bold pt-1.5 transition-colors ${
                          isSelected ? "text-[#00F0FF]" : "text-zinc-500 group-hover:text-zinc-300"
                        }`}
                      >
                        0{index + 1}
                      </span>

                      <div className="space-y-2">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <h3
                            className={`font-display text-xl sm:text-2xl font-bold transition-all ${
                              isSelected
                                ? "text-white translate-x-1"
                                : "text-zinc-300 group-hover:text-white"
                            }`}
                          >
                            {service.title}
                          </h3>
                          <span className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-white/[0.04] border border-white/[0.08] text-zinc-400">
                            {service.badge}
                          </span>
                        </div>

                        <p className="text-xs sm:text-sm text-[#A4A6BA] leading-relaxed max-w-xl">
                          {service.description}
                        </p>

                        {/* Compact Deliverables Pills */}
                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {service.deliverables.map((d, i) => (
                            <span
                              key={i}
                              className={`text-[10px] font-mono px-2 py-0.5 rounded-md border transition-colors ${
                                isSelected
                                  ? "bg-[#7C5CFF]/15 border-[#7C5CFF]/35 text-zinc-200"
                                  : "bg-white/[0.02] border-white/[0.06] text-zinc-400"
                              }`}
                            >
                              {d}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        sounds.playClick();
                        onSelectService(service.title);
                      }}
                      aria-label={`Get quote for ${service.title}`}
                      className={`p-2.5 rounded-xl border transition-all shrink-0 cursor-pointer ${
                        isSelected
                          ? "bg-white text-black border-white shadow-[0_0_20px_rgba(255,255,255,0.25)]"
                          : "bg-white/[0.04] border-white/10 text-zinc-400 group-hover:text-white group-hover:border-white/25"
                      }`}
                    >
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
