"use client";

import { useRef } from "react";
import { processSteps } from "@/data/agencyData";
import { CheckCircle2 } from "lucide-react";
import { motion, useScroll, useSpring } from "framer-motion";

export default function Process() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 0.85", "center 0.45"],
  });
  const lineScaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
  });

  return (
    <section
      ref={sectionRef}
      id="process"
      className="relative py-24 sm:py-32 border-t border-white/[0.08]"
    >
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
            From product discovery and interactive design to edge deployment, every build follows a structured 5-phase engineering protocol.
          </p>
        </motion.div>

        {/* Scroll-Scrubbed Hairline Progress Track */}
        <div className="relative mb-8 hidden lg:block py-2">
          <div className="h-[1px] w-full bg-white/[0.08]" />
          <motion.div
            style={{ scaleX: lineScaleX, transformOrigin: "left" }}
            className="h-[2px] w-full bg-gradient-to-r from-[#7C5CFF] via-[#00F0FF] to-[#E2C792] -mt-[1.5px]"
          />
        </div>

        {/* 5 Phase Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          {processSteps.map((step, idx) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ duration: 0.45, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -5 }}
              className="studio-surface rounded-2xl p-5 flex flex-col justify-between hover:border-[#7C5CFF]/45 transition-colors"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="font-mono text-xs font-bold text-[#E2C792] inline-flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#7C5CFF]" />
                    {step.step}
                  </span>
                  <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#030307] border border-white/[0.08] text-[#A4A6BA]">
                    {step.duration}
                  </span>
                </div>

                <h3 className="font-heading text-base font-bold text-[#F5F3EE] mb-2">
                  {step.title}
                </h3>

                <p className="text-xs text-[#A4A6BA] leading-relaxed mb-5">
                  {step.description}
                </p>
              </div>

              <div className="pt-3 border-t border-white/[0.06] space-y-1.5">
                {step.deliverables.map((del) => (
                  <div key={del} className="flex items-start gap-1.5 text-[11px] text-[#D1D1DE]">
                    <CheckCircle2 className="w-3 h-3 text-[#7C5CFF] shrink-0 mt-0.5" />
                    <span>{del}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
