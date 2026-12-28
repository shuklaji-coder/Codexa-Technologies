"use client";

import { useState } from "react";
import { servicesData, whyChooseUsData, statsData, techMarquee } from "@/data/agencyData";
import {
  Globe,
  ShoppingCart,
  Code2,
  Smartphone,
  Palette,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  Layers,
  Zap,
  TrendingUp,
  BadgePercent,
  Headphones,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import CounterNumber from "./animations/CounterNumber";
import SpotlightCard from "./animations/SpotlightCard";
import { sounds } from "@/utils/soundEffects";

interface ServicesProps {
  onSelectService: (serviceName: string) => void;
}

const SERVICE_BENCHMARKS: Record<string, { stat: string; label: string }> = {
  "web-dev": { stat: "99 / 100", label: "Lighthouse Vitals" },
  ecommerce: { stat: "+38% AOV", label: "1-Tap UPI Checkout" },
  "web-apps": { stat: "<14ms API", label: "Edge Cloud Core" },
  "mobile-apps": { stat: "60.0 FPS", label: "iOS & Android Native" },
  "ui-ux": { stat: "3D WebGL", label: "Bespoke Systems" },
  maintenance: { stat: "99.99%", label: "Uptime SLA" },
};

export default function Services({ onSelectService }: ServicesProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeService = servicesData[activeIndex] || servicesData[0];
  const activeBenchmark =
    SERVICE_BENCHMARKS[activeService.id] || SERVICE_BENCHMARKS["web-dev"];

  const getServiceIcon = (name: string, className = "w-5 h-5") => {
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

  const getPillarIcon = (icon: string) => {
    const cls = "w-4 h-4 text-[#A28BFF]";
    switch (icon) {
      case "Zap":
        return <Zap className={cls} />;
      case "Layers":
        return <Layers className={cls} />;
      case "Smartphone":
        return <Smartphone className={cls} />;
      case "TrendingUp":
        return <TrendingUp className={cls} />;
      case "BadgePercent":
        return <BadgePercent className={cls} />;
      case "Headphones":
        return <Headphones className={cls} />;
      default:
        return <Layers className={cls} />;
    }
  };

  return (
    <section id="services" className="relative py-24 sm:py-32 border-t border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Animated Editorial Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14 pb-8 border-b border-white/[0.08]"
        >
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.22em] text-[#A28BFF] mb-3.5">
              <span className="w-5 h-[1px] bg-[#A28BFF]" />
              <span>03 // Capabilities &amp; Stack</span>
            </div>

            <h2 className="font-heading text-3xl sm:text-5xl font-bold tracking-[-0.025em] text-[#F5F3EE] leading-[1.05]">
              Code as craft.{" "}
              <span className="text-violet-gradient">Built to scale.</span>
            </h2>
          </div>

          <p className="text-sm text-[#A4A6BA] leading-relaxed max-w-md">
            Zero cookie-cutter templates. Every web platform, mobile app, and 3D interface is engineered from scratch for sub-second speed.
          </p>
        </motion.div>

        {/* Main Interactive Capabilities Bento (5 / 7 Split) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-16">
          {/* Left 5 Cols: Active Discipline Inspector */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <SpotlightCard
              spotlightColor="rgba(124, 92, 255, 0.16)"
              spotlightSize={360}
              className="rounded-3xl"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeService.id}
                  initial={{ opacity: 0, y: 12, scale: 0.99 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10, scale: 0.99 }}
                  transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  className="glass-card rounded-3xl p-6 sm:p-8 relative overflow-hidden"
                >
                  <div className="absolute top-0 inset-x-10 h-[2px] bg-gradient-to-r from-transparent via-[#7C5CFF] to-transparent" />

                  <div className="flex items-center justify-between gap-4 mb-6">
                    <motion.div
                      initial={{ scale: 0.85, rotate: -6 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ duration: 0.3 }}
                      className="w-11 h-11 rounded-2xl bg-[#7C5CFF]/12 border border-[#7C5CFF]/35 flex items-center justify-center text-[#A28BFF]"
                    >
                      {getServiceIcon(activeService.iconName)}
                    </motion.div>

                    <div className="text-right">
                      <div className="font-heading text-xl font-bold text-[#E2C792]">
                        {activeBenchmark.stat}
                      </div>
                      <div className="text-[10.5px] font-mono uppercase tracking-wider text-[#6B6B82]">
                        {activeBenchmark.label}
                      </div>
                    </div>
                  </div>

                  <span className="inline-block text-[10.5px] font-mono uppercase tracking-widest text-[#00F0FF] mb-2">
                    {activeService.badge}
                  </span>

                  <h3 className="font-heading text-2xl font-bold text-[#F5F3EE] mb-3">
                    {activeService.title}
                  </h3>

                  <p className="text-sm text-[#A4A6BA] leading-relaxed mb-6">
                    {activeService.description}
                  </p>

                  <div className="space-y-2.5 mb-7 pt-5 border-t border-white/[0.07]">
                    {activeService.deliverables.map((item, dIdx) => (
                      <motion.div
                        key={item}
                        initial={{ opacity: 0, x: -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.04 + dIdx * 0.04 }}
                        className="flex items-center gap-2.5 text-xs sm:text-sm text-[#F5F3EE]"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#7C5CFF] shrink-0" />
                        <span>{item}</span>
                      </motion.div>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      sounds.playClick();
                      onSelectService(activeService.title);
                    }}
                    className="violet-glow-btn btn-shimmer w-full py-3.5 px-5 rounded-xl font-heading text-xs uppercase tracking-wider font-semibold text-white inline-flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>Send Enquiry</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </motion.div>
              </AnimatePresence>
            </SpotlightCard>
          </div>

          {/* Right 7 Cols: Interactive Capability Selector Ledger with Sliding Bar */}
          <div className="lg:col-span-7 space-y-3">
            {servicesData.map((service, idx) => {
              const isActive = idx === activeIndex;
              return (
                <motion.button
                  key={service.id}
                  type="button"
                  initial={{ opacity: 0, x: 16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-30px" }}
                  transition={{ duration: 0.4, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                  onClick={() => {
                    sounds.playClick();
                    setActiveIndex(idx);
                  }}
                  onMouseEnter={() => setActiveIndex(idx)}
                  className={`relative w-full text-left p-5 sm:p-6 rounded-2xl border transition-colors duration-200 flex items-center justify-between gap-4 cursor-pointer overflow-hidden ${
                    isActive
                      ? "bg-[#10101D] border-[#7C5CFF]/55 shadow-[0_12px_32px_-12px_rgba(124,92,255,0.28)]"
                      : "bg-[#090912] border-white/[0.07] hover:border-white/[0.15]"
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeCapabilityBar"
                      transition={{ type: "spring", stiffness: 360, damping: 32 }}
                      className="absolute left-0 top-3 bottom-3 w-[3px] rounded-full bg-gradient-to-b from-[#7C5CFF] to-[#00F0FF]"
                    />
                  )}

                  <div className="flex items-start sm:items-center gap-4 min-w-0 pl-1">
                    <span
                      className={`font-mono text-xs pt-1 sm:pt-0 ${
                        isActive ? "text-[#00F0FF]" : "text-[#6B6B82]"
                      }`}
                    >
                      0{idx + 1}
                    </span>

                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <h3
                          className={`font-heading text-base sm:text-lg font-bold transition-colors ${
                            isActive ? "text-[#F5F3EE]" : "text-[#D1D1DE]"
                          }`}
                        >
                          {service.title}
                        </h3>
                        <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#030307] border border-white/[0.08] text-[#A4A6BA]">
                          {service.badge}
                        </span>
                      </div>
                      <p className="text-xs text-[#A4A6BA] mt-1 line-clamp-1">
                        {service.deliverables.join(" • ")}
                      </p>
                    </div>
                  </div>

                  <ArrowRight
                    className={`w-4 h-4 shrink-0 transition-transform ${
                      isActive ? "text-[#A28BFF] translate-x-1" : "text-[#6B6B82]"
                    }`}
                  />
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Studio Telemetry + Core Advantages Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          {statsData.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              whileHover={{ y: -3 }}
              className="studio-surface rounded-2xl p-5 sm:p-6 hover:border-[#7C5CFF]/35 transition-colors"
            >
              <span className="text-[10px] font-mono uppercase tracking-widest text-[#6B6B82]">
                0{idx + 1} // Metric
              </span>
              <div className="font-heading text-3xl sm:text-4xl font-bold text-[#E2C792] mt-2 mb-1">
                <CounterNumber value={stat.value} />
              </div>
              <div className="font-heading text-sm font-semibold text-[#F5F3EE]">
                {stat.label}
              </div>
              <div className="text-[11px] font-mono text-[#A4A6BA] mt-0.5">
                {stat.helper}
              </div>
            </motion.div>
          ))}
        </div>

        {/* 6 Engineering Pillars Compact Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-14">
          {whyChooseUsData.map((pillar, idx) => (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              whileHover={{ y: -3 }}
              className="p-5 rounded-2xl bg-[#090912]/70 border border-white/[0.07] hover:border-[#7C5CFF]/35 transition-colors flex items-start gap-3.5"
            >
              <div className="p-2.5 rounded-xl bg-[#7C5CFF]/10 border border-[#7C5CFF]/20 shrink-0 mt-0.5">
                {getPillarIcon(pillar.icon)}
              </div>
              <div>
                <h4 className="font-heading text-sm font-bold text-[#F5F3EE] mb-1">
                  {pillar.title}
                </h4>
                <p className="text-xs text-[#A4A6BA] leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Architectural Tech Stack Marquee */}
        <div className="pt-8 border-t border-white/[0.07] overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
          <div className="flex w-max gap-3 animate-marquee">
            {[...techMarquee, ...techMarquee].map((tech, idx) => (
              <div
                key={`${tech.name}-${idx}`}
                className="inline-flex items-center gap-2.5 px-4 py-2 rounded-xl bg-[#090912] border border-white/[0.07] text-xs font-mono text-[#F5F3EE] shrink-0"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#7C5CFF]" />
                <span>{tech.name}</span>
                <span className="text-[#6B6B82]">/ {tech.category}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
