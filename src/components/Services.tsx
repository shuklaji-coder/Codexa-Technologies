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
import { motion, AnimatePresence, useMotionValue, useSpring } from "framer-motion";
import TiltCard from "./animations/TiltCard";
import SpotlightCard from "./animations/SpotlightCard";
import { ScrollWordReveal } from "./animations/ScrollChoreography";
import { sounds } from "@/utils/soundEffects";

interface ServicesProps {
  onSelectService: (serviceName: string) => void;
}

const SERVICE_REEL_PREVIEWS: Record<
  string,
  {
    eyebrow: string;
    stat: string;
    sub: string;
    gradient: string;
    bars: number[];
  }
> = {
  "web-dev": {
    eyebrow: "EDGE FLAGSHIP",
    stat: "99 / 100",
    sub: "Lighthouse Core Web Vitals",
    gradient: "from-[#7C5CFF] via-[#5B3DF5] to-[#00F0FF]",
    bars: [92, 98, 95, 100, 99],
  },
  ecommerce: {
    eyebrow: "CONVERSION ENGINE",
    stat: "+38% AOV",
    sub: "1-Tap UPI & Instant Checkout",
    gradient: "from-emerald-500 via-teal-400 to-[#00F0FF]",
    bars: [65, 78, 84, 92, 98],
  },
  "web-apps": {
    eyebrow: "CLOUD SAAS CORE",
    stat: "<14ms API",
    sub: "RBAC, WebSockets & Dashboards",
    gradient: "from-[#00F0FF] via-indigo-500 to-[#7C5CFF]",
    bars: [88, 94, 91, 97, 96],
  },
  "mobile-apps": {
    eyebrow: "STORE READY",
    stat: "60.0 FPS",
    sub: "iOS & Android Native Experience",
    gradient: "from-amber-400 via-rose-500 to-[#7C5CFF]",
    bars: [90, 95, 93, 98, 100],
  },
  "ui-ux": {
    eyebrow: "ATELIER MOTION",
    stat: "3D WEBGL",
    sub: "Figma Systems & Shaders",
    gradient: "from-pink-500 via-[#A28BFF] to-[#00F0FF]",
    bars: [84, 92, 96, 99, 100],
  },
  maintenance: {
    eyebrow: "SLA GUARDIAN",
    stat: "99.99%",
    sub: "Zero-Downtime Edge Ops",
    gradient: "from-emerald-400 via-cyan-400 to-blue-500",
    bars: [99, 100, 99, 100, 100],
  },
};

export default function Services({ onSelectService }: ServicesProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHoveringLedger, setIsHoveringLedger] = useState(false);
  const activeService = servicesData[activeIndex] || servicesData[0];
  const activePreview =
    SERVICE_REEL_PREVIEWS[activeService.id] || SERVICE_REEL_PREVIEWS["web-dev"];

  // Smooth spring-damped cursor tracking for Floating Holographic Preview Reel
  const cursorX = useMotionValue(-300);
  const cursorY = useMotionValue(-300);
  const springX = useSpring(cursorX, { stiffness: 260, damping: 24, mass: 0.6 });
  const springY = useSpring(cursorY, { stiffness: 260, damping: 24, mass: 0.6 });

  const handleLedgerMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    cursorX.set(e.clientX + 26);
    cursorY.set(e.clientY - 95);
  };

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

              <ScrollWordReveal
                text="We don’t assemble cookie-cutter templates. Every experience is engineered from scratch with WebGL depth, Next.js speed, and bespoke motion design."
                className="mt-5 text-sm sm:text-base leading-relaxed"
              />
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
          <div
            onMouseMove={handleLedgerMouseMove}
            onMouseEnter={() => setIsHoveringLedger(true)}
            onMouseLeave={() => setIsHoveringLedger(false)}
            className="lg:col-span-7 divide-y divide-white/[0.08] border-y border-white/[0.08] relative"
          >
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

      {/* Hover-Follow Tilted Holographic Floating Preview Reel (Desktop Fine Pointer) */}
      <AnimatePresence>
        {isHoveringLedger && (
          <motion.div
            initial={{ opacity: 0, scale: 0.86, rotate: -6 }}
            animate={{ opacity: 1, scale: 1, rotate: -3 }}
            exit={{ opacity: 0, scale: 0.86, rotate: -6 }}
            transition={{ duration: 0.2 }}
            style={{ x: springX, y: springY }}
            className="hidden lg:block fixed top-0 left-0 z-40 pointer-events-none w-[240px]"
          >
            <div className="rounded-2xl bg-[#090916]/90 border border-white/20 backdrop-blur-2xl p-4 shadow-[0_25px_60px_rgba(0,0,0,0.85),0_0_30px_rgba(124,92,255,0.3)] overflow-hidden relative">
              <div
                className={`h-1.5 w-full rounded-full bg-gradient-to-r ${activePreview.gradient} mb-3`}
              />

              <div className="flex items-center justify-between text-[9px] font-mono uppercase tracking-widest text-[#00F0FF] mb-1">
                <span>0{activeIndex + 1} // {activePreview.eyebrow}</span>
                <Sparkles className="w-3 h-3" />
              </div>

              <div className="font-display text-2xl font-extrabold text-white tracking-tight">
                {activePreview.stat}
              </div>
              <div className="text-[10.5px] font-mono text-zinc-400 mt-0.5 mb-3">
                {activePreview.sub}
              </div>

              {/* Mini Animated Telemetry Bars */}
              <div className="flex items-end gap-1.5 h-8 pt-2 border-t border-white/10">
                {activePreview.bars.map((val, idx) => (
                  <motion.div
                    key={`${activeService.id}-${idx}`}
                    initial={{ height: "20%" }}
                    animate={{ height: `${val}%` }}
                    transition={{ duration: 0.35, delay: idx * 0.04 }}
                    className={`flex-1 rounded-t-sm bg-gradient-to-t ${activePreview.gradient} opacity-85`}
                  />
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
