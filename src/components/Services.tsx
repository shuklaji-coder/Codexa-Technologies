"use client";

import { servicesData, whyChooseUsData, statsData, techMarquee } from "@/data/agencyData";
import {
  Globe,
  ShoppingCart,
  Code2,
  Smartphone,
  Palette,
  ShieldCheck,
  ArrowUpRight,
  Layers,
  Zap,
  TrendingUp,
  BadgePercent,
  Headphones,
} from "lucide-react";
import { motion } from "framer-motion";
import CounterNumber from "./animations/CounterNumber";
import TiltCard from "./animations/TiltCard";
import SpotlightCard from "./animations/SpotlightCard";
import { ScrollVelocityRibbon } from "./animations/ScrollChoreography";
import { sounds } from "@/utils/soundEffects";

interface ServicesProps {
  onSelectService: (serviceName: string) => void;
}

const BENTO_LAYOUT: Record<
  string,
  { span: string; stat: string; sub: string; accent: string }
> = {
  "web-dev": {
    span: "lg:col-span-7",
    stat: "99 / 100",
    sub: "Lighthouse Score",
    accent: "#7C5CFF",
  },
  ecommerce: {
    span: "lg:col-span-5",
    stat: "+38% AOV",
    sub: "1-Tap UPI Flow",
    accent: "#00F0FF",
  },
  "web-apps": {
    span: "lg:col-span-4",
    stat: "<14ms",
    sub: "Edge API Core",
    accent: "#A28BFF",
  },
  "mobile-apps": {
    span: "lg:col-span-4",
    stat: "60 FPS",
    sub: "iOS & Android",
    accent: "#E2C792",
  },
  "ui-ux": {
    span: "lg:col-span-4",
    stat: "3D WebGL",
    sub: "Bespoke Motion",
    accent: "#00F0FF",
  },
  maintenance: {
    span: "lg:col-span-12",
    stat: "99.99%",
    sub: "Zero-Downtime SLA",
    accent: "#E2C792",
  },
};

export default function Services({ onSelectService }: ServicesProps) {
  const getServiceIcon = (name: string) => {
    const cls = "w-5 h-5";
    switch (name) {
      case "Globe":
        return <Globe className={cls} />;
      case "ShoppingCart":
        return <ShoppingCart className={cls} />;
      case "Code2":
        return <Code2 className={cls} />;
      case "Smartphone":
        return <Smartphone className={cls} />;
      case "Palette":
        return <Palette className={cls} />;
      case "ShieldCheck":
        return <ShieldCheck className={cls} />;
      default:
        return <Layers className={cls} />;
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
        {/* Editorial Header */}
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
              <span>03 // Capabilities Bento</span>
            </div>

            <h2 className="font-heading text-3xl sm:text-5xl font-bold tracking-[-0.025em] text-[#F5F3EE] leading-[1.05]">
              Code as craft.{" "}
              <span className="text-violet-gradient">Built to scale.</span>
            </h2>
          </div>

          <p className="text-sm text-[#A4A6BA] leading-relaxed max-w-md">
            Tap any capability card below to send an enquiry for your custom website, mobile app, or SaaS architecture.
          </p>
        </motion.div>

        {/* Asymmetric 12-Col Animated Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 mb-14">
          {servicesData.map((service, idx) => {
            const meta = BENTO_LAYOUT[service.id] || BENTO_LAYOUT["web-apps"];
            const isWide = service.id === "maintenance";

            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 22, scale: 0.98 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.48, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                className={`${meta.span} flex`}
              >
                <TiltCard maxTilt={3.5} glare={true} className="w-full flex">
                  <SpotlightCard
                    spotlightColor="rgba(124, 92, 255, 0.16)"
                    spotlightSize={380}
                    className={`glass-card rounded-3xl p-6 sm:p-7 w-full flex flex-col justify-between relative overflow-hidden group ${
                      isWide ? "lg:flex-row lg:items-center lg:gap-10" : ""
                    }`}
                  >
                    <div className={isWide ? "lg:flex-1" : ""}>
                      {/* Top Row: Icon + Benchmark Stat */}
                      <div className="flex items-center justify-between gap-4 mb-5">
                        <div className="flex items-center gap-3">
                          <div className="w-11 h-11 rounded-2xl bg-[#030307] border border-white/[0.1] group-hover:border-[#7C5CFF]/60 flex items-center justify-center text-[#A28BFF] transition-colors">
                            {getServiceIcon(service.iconName)}
                          </div>
                          <span className="text-[10px] font-mono uppercase tracking-[0.18em] px-2.5 py-1 rounded-full bg-[#030307] border border-white/[0.08] text-[#00F0FF]">
                            {service.badge}
                          </span>
                        </div>

                        <div className="text-right">
                          <div className="font-heading text-lg sm:text-xl font-bold text-[#E2C792]">
                            {meta.stat}
                          </div>
                          <div className="text-[10px] font-mono uppercase tracking-wider text-[#6B6B82]">
                            {meta.sub}
                          </div>
                        </div>
                      </div>

                      <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#F5F3EE] mb-2">
                        {service.title}
                      </h3>

                      <p className="text-xs sm:text-sm text-[#A4A6BA] leading-relaxed mb-5 max-w-xl">
                        {service.description}
                      </p>

                      {/* Animated Micro-Visual Progress Bars on Lead Bento Cards */}
                      {service.id === "web-dev" && (
                        <div className="p-3.5 rounded-2xl bg-[#030307]/85 border border-white/[0.07] mb-5 space-y-2">
                          <div className="flex items-center justify-between text-[10px] font-mono text-[#A4A6BA]">
                            <span>CORE WEB VITALS</span>
                            <span className="text-[#00F0FF]">99 / 100</span>
                          </div>
                          <div className="h-1.5 w-full rounded-full bg-white/[0.06] overflow-hidden">
                            <motion.div
                              initial={{ width: "0%" }}
                              whileInView={{ width: "98%" }}
                              viewport={{ once: true }}
                              transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
                              className="h-full rounded-full bg-gradient-to-r from-[#7C5CFF] to-[#00F0FF]"
                            />
                          </div>
                        </div>
                      )}

                      {service.id === "ecommerce" && (
                        <div className="p-3.5 rounded-2xl bg-[#030307]/85 border border-white/[0.07] mb-5 flex items-end gap-2 h-14">
                          {[35, 52, 48, 70, 84, 96].map((h, bIdx) => (
                            <motion.div
                              key={bIdx}
                              initial={{ height: "12%" }}
                              whileInView={{ height: `${h}%` }}
                              viewport={{ once: true }}
                              transition={{ duration: 0.7, delay: bIdx * 0.08 }}
                              className="flex-1 rounded-t-md bg-gradient-to-t from-[#7C5CFF]/60 to-[#00F0FF]"
                            />
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Deliverables + Send Enquiry Action */}
                    <div className={isWide ? "lg:w-[420px] shrink-0" : ""}>
                      <div className="flex flex-wrap gap-1.5 mb-5">
                        {service.deliverables.map((del) => (
                          <span
                            key={del}
                            className="px-2.5 py-1 rounded-lg bg-[#030307] border border-white/[0.07] text-[10.5px] font-mono text-[#D1D1DE]"
                          >
                            {del}
                          </span>
                        ))}
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          sounds.playClick();
                          onSelectService(service.title);
                        }}
                        className="w-full py-3 px-4 rounded-xl bg-[#030307] hover:bg-[#7C5CFF] border border-white/[0.1] hover:border-[#7C5CFF] font-heading text-xs uppercase tracking-wider font-semibold text-[#F5F3EE] hover:text-white inline-flex items-center justify-between transition-all cursor-pointer group/btn"
                      >
                        <span>Send Enquiry</span>
                        <ArrowUpRight className="w-4 h-4 text-[#A28BFF] group-hover/btn:text-white group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-all" />
                      </button>
                    </div>
                  </SpotlightCard>
                </TiltCard>
              </motion.div>
            );
          })}
        </div>

        {/* Studio Telemetry Counters */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          {statsData.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              whileHover={{ y: -4 }}
              className="studio-surface rounded-2xl p-5 sm:p-6 hover:border-[#7C5CFF]/40 transition-colors"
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
              className="p-5 rounded-2xl bg-[#090912]/70 border border-white/[0.07] hover:border-[#7C5CFF]/40 transition-colors flex items-start gap-3.5"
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

        {/* Scroll-Velocity Driven Tech Stack Marquee */}
        <div className="pt-8 border-t border-white/[0.07] overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
          <ScrollVelocityRibbon baseVelocity={-2.2}>
            <div className="flex w-max gap-3 pr-3">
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
          </ScrollVelocityRibbon>
        </div>
      </div>
    </section>
  );
}
