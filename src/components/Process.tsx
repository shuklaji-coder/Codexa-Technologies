"use client";

import { useState, useRef } from "react";
import { processSteps } from "@/data/agencyData";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import SpotlightCard from "./animations/SpotlightCard";
import { sounds } from "@/utils/soundEffects";

export default function Process() {
  const [activeIdx, setActiveIdx] = useState(0);
  const sectionRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 0.85", "center 0.45"],
  });
  const lineScaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
  });

  const activeStep = processSteps[activeIdx] || processSteps[0];

  return (
    <section
      ref={sectionRef}
      id="process"
      className="relative py-24 sm:py-32 border-t border-white/[0.08]"
    >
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
            <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.22em] text-[#00F0FF] mb-3.5">
              <span className="w-5 h-[1px] bg-[#00F0FF]" />
              <span>04 // Delivery Blueprint</span>
            </div>

            <h2 className="font-heading text-3xl sm:text-5xl font-bold tracking-[-0.025em] text-[#F5F3EE] leading-[1.05]">
              Predictable sprints.{" "}
              <span className="text-violet-gradient">Zero guesswork.</span>
            </h2>
          </div>

          <p className="text-sm text-[#A4A6BA] leading-relaxed max-w-md">
            Click any sprint phase below to inspect deliverables—from Day 1 architecture to production launch.
          </p>
        </motion.div>

        {/* Scroll-Scrubbed Progress Rail */}
        <div className="relative mb-6 hidden lg:block py-2">
          <div className="h-[1px] w-full bg-white/[0.08]" />
          <motion.div
            style={{ scaleX: lineScaleX, transformOrigin: "left" }}
            className="h-[2px] w-full bg-gradient-to-r from-[#7C5CFF] via-[#00F0FF] to-[#E2C792] -mt-[1.5px]"
          />
        </div>

        {/* 5 Interactive Step Selector Nodes */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 mb-8">
          {processSteps.map((step, idx) => {
            const isSelected = idx === activeIdx;
            return (
              <motion.button
                key={step.step}
                type="button"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-30px" }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                whileHover={{ y: -3 }}
                onClick={() => {
                  sounds.playClick();
                  setActiveIdx(idx);
                }}
                className={`relative text-left p-4 rounded-2xl border transition-colors cursor-pointer overflow-hidden ${
                  isSelected
                    ? "bg-[#10101D] border-[#7C5CFF]/65 shadow-[0_14px_34px_-14px_rgba(124,92,255,0.4)]"
                    : "bg-[#090912] border-white/[0.07] hover:border-white/[0.16]"
                }`}
              >
                {isSelected && (
                  <motion.div
                    layoutId="processActiveBar"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-[#7C5CFF] to-[#00F0FF]"
                  />
                )}

                <div className="flex items-center justify-between gap-2 mb-2">
                  <span
                    className={`font-mono text-xs font-bold ${
                      isSelected ? "text-[#00F0FF]" : "text-[#E2C792]"
                    }`}
                  >
                    {step.step}
                  </span>
                  <span className="text-[10px] font-mono text-[#6B6B82]">
                    {step.duration}
                  </span>
                </div>

                <div className="font-heading text-sm font-bold text-[#F5F3EE]">
                  {step.title}
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Expanded Active Phase Inspector */}
        <SpotlightCard
          spotlightColor="rgba(0, 240, 255, 0.12)"
          spotlightSize={420}
          className="rounded-3xl"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStep.step}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="glass-card rounded-3xl p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
            >
              <div className="lg:col-span-7 space-y-4">
                <div className="flex items-center gap-3">
                  <span className="px-3 py-1 rounded-full bg-[#7C5CFF]/15 border border-[#7C5CFF]/40 text-xs font-mono text-[#A28BFF]">
                    Phase {activeStep.step}
                  </span>
                  <span className="text-xs font-mono text-[#E2C792]">
                    {activeStep.duration}
                  </span>
                </div>

                <h3 className="font-heading text-2xl sm:text-3xl font-bold text-[#F5F3EE]">
                  {activeStep.title}
                </h3>

                <p className="text-sm sm:text-base text-[#A4A6BA] leading-relaxed max-w-2xl">
                  {activeStep.description}
                </p>
              </div>

              <div className="lg:col-span-5 rounded-2xl bg-[#030307] border border-white/[0.08] p-5 sm:p-6 space-y-3">
                <div className="flex items-center justify-between text-[10.5px] font-mono uppercase tracking-widest text-[#6B6B82] pb-2 border-b border-white/[0.07]">
                  <span>Phase Deliverables</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#00F0FF]" />
                </div>

                {activeStep.deliverables.map((del, dIdx) => (
                  <motion.div
                    key={del}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 + dIdx * 0.05 }}
                    className="flex items-center gap-2.5 text-xs sm:text-sm text-[#F5F3EE]"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#7C5CFF] shrink-0" />
                    <span>{del}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </SpotlightCard>
      </div>
    </section>
  );
}
