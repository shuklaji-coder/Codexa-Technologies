"use client";

import { useState } from "react";
import Image from "next/image";
import {
  Terminal,
  Zap,
  ShieldCheck,
  Github,
  Linkedin,
  MessageSquare,
  ArrowUpRight,
} from "lucide-react";
import { motion } from "framer-motion";
import SpotlightCard from "./animations/SpotlightCard";
import { sounds } from "@/utils/soundEffects";

const ARCHITECT_ADVANTAGES = [
  {
    icon: Terminal,
    title: "Direct Engineer Access",
    desc: "Zero account managers or junior handoffs. You collaborate directly with the lead architect writing your codebase.",
  },
  {
    icon: Zap,
    title: "10x Sprint Velocity",
    desc: "No agency bureaucracy. Architectural decisions, revisions, and staging deployments ship in hours, not weeks.",
  },
  {
    icon: ShieldCheck,
    title: "100% IP & GitHub Ownership",
    desc: "Clean, modular, documented repositories handed over from Day 1. Complete ownership with zero vendor lock-in.",
  },
];

export default function FounderSpotlight() {
  const [imageLoaded, setImageLoaded] = useState(true);

  const whatsappMessage = encodeURIComponent(
    "Hi Rohan, I saw your Techlifa profile and want to speak directly regarding a new project build."
  );

  return (
    <section id="founder" className="relative py-20 sm:py-28 border-t border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SpotlightCard
          spotlightColor="rgba(226, 199, 146, 0.1)"
          spotlightSize={480}
          className="rounded-3xl"
        >
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="glass-card rounded-3xl p-6 sm:p-10 lg:p-14 relative overflow-hidden"
          >
            <div className="absolute top-0 inset-x-12 h-[1px] bg-gradient-to-r from-transparent via-[#E2C792]/50 to-transparent" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* Left 5 Cols: Editorial Portrait */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                className="lg:col-span-5 flex flex-col items-center lg:items-start text-center lg:text-left"
              >
                <motion.div
                  whileHover={{ scale: 1.03 }}
                  transition={{ type: "spring", stiffness: 280, damping: 22 }}
                  className="relative w-44 h-44 sm:w-52 sm:h-52 mb-6 rounded-3xl overflow-hidden border border-[#E2C792]/35 bg-[#030307] shadow-[0_24px_60px_rgba(0,0,0,0.85)]"
                >
                  {imageLoaded ? (
                    <Image
                      src="/founder.png"
                      alt="Rohan Shukla — Founder & Lead Architect at Techlifa Technologies"
                      width={260}
                      height={260}
                      className="w-full h-full object-cover object-center"
                      onError={() => setImageLoaded(false)}
                      priority
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-4">
                      <Terminal className="w-12 h-12 text-[#A28BFF] mb-2" />
                      <span className="font-heading font-bold text-[#F5F3EE]">Rohan Shukla</span>
                    </div>
                  )}
                </motion.div>

                <span className="inline-flex items-center gap-2 text-[10.5px] font-mono uppercase tracking-[0.2em] text-[#E2C792] mb-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#00F0FF] animate-pulse" />
                  <span>Founder &amp; Lead Architect</span>
                </span>

                <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#F5F3EE] mb-2">
                  Rohan Shukla
                </h2>

                <p className="text-sm text-[#A4A6BA] leading-relaxed max-w-sm mb-5">
                  Full-stack systems architect engineering Next.js platforms, Java/Node backends, and mobile ecosystems directly with founders.
                </p>

                <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 mb-6">
                  {["Next.js & 3D", "MERN Stack", "Java Full Stack", "React Native"].map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-md bg-[#030307] border border-white/[0.08] text-[10.5px] font-mono text-[#A4A6BA]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3">
                  <a
                    href={`https://wa.me/919580849709?text=${whatsappMessage}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => sounds.playClick()}
                    className="violet-glow-btn btn-shimmer px-5 py-3 rounded-xl font-heading text-xs uppercase tracking-wider font-semibold text-white inline-flex items-center gap-2"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>WhatsApp Rohan</span>
                  </a>

                  <a
                    href="https://www.linkedin.com/in/rohan-shukla-0b8889321/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-xl bg-[#030307] hover:bg-[#10101D] border border-white/[0.1] text-[#F5F3EE] transition-colors inline-flex items-center gap-1.5 text-xs font-mono"
                    aria-label="Rohan Shukla on LinkedIn"
                  >
                    <Linkedin className="w-4 h-4 text-[#00F0FF]" />
                    <span>LinkedIn</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#6B6B82]" />
                  </a>

                  <a
                    href="https://github.com/shuklaji-coder"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-xl bg-[#030307] hover:bg-[#10101D] border border-white/[0.1] text-[#A4A6BA] hover:text-[#F5F3EE] transition-colors"
                    aria-label="GitHub Profile"
                  >
                    <Github className="w-4 h-4" />
                  </a>
                </div>
              </motion.div>

              {/* Right 7 Cols: Staggered Craftsmanship Principles */}
              <div className="lg:col-span-7 space-y-4">
                <div className="pb-4 border-b border-white/[0.08]">
                  <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#A28BFF] block mb-2">
                    05 // Why Founders Work With Us Directly
                  </span>
                  <h3 className="font-heading text-2xl sm:text-3xl font-bold text-[#F5F3EE]">
                    Senior engineering accountability—never outsourced.
                  </h3>
                </div>

                <div className="space-y-3 pt-2">
                  {ARCHITECT_ADVANTAGES.map((adv, idx) => (
                    <motion.div
                      key={adv.title}
                      initial={{ opacity: 0, x: 18 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.45, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                      whileHover={{ x: 4 }}
                      className="p-5 rounded-2xl bg-[#030307]/85 border border-white/[0.07] hover:border-[#7C5CFF]/40 transition-colors flex items-start gap-4"
                    >
                      <div className="p-2.5 rounded-xl bg-[#7C5CFF]/12 border border-[#7C5CFF]/25 text-[#A28BFF] shrink-0">
                        <adv.icon className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="font-heading text-base font-bold text-[#F5F3EE] mb-1">
                          {adv.title}
                        </h4>
                        <p className="text-xs sm:text-sm text-[#A4A6BA] leading-relaxed">
                          {adv.desc}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </SpotlightCard>
      </div>
    </section>
  );
}
