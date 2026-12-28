"use client";

import { pricingPlans, PricingPlan } from "@/data/agencyData";
import { Check, Clock, RefreshCw, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import TiltCard from "./animations/TiltCard";
import SpotlightCard from "./animations/SpotlightCard";
import BorderBeam from "./animations/BorderBeam";
import { sounds } from "@/utils/soundEffects";

interface PricingProps {
  onSelectPlan: (planName: string) => void;
}

export default function Pricing({ onSelectPlan }: PricingProps) {
  return (
    <section id="pricing" className="relative py-24 sm:py-32 border-t border-white/[0.08]">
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
              <span>06 // Investment Plans</span>
            </div>

            <h2 className="font-heading text-3xl sm:text-5xl font-bold tracking-[-0.025em] text-[#F5F3EE] leading-[1.05]">
              Fixed milestones.{" "}
              <span className="text-champagne-gradient">Transparent pricing.</span>
            </h2>
          </div>

          <p className="text-sm text-[#A4A6BA] leading-relaxed max-w-md">
            Clear fixed-scope packages with full source code handover—or click Send Enquiry for custom mobile apps and SaaS builds.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {pricingPlans.map((plan: PricingPlan, idx: number) => {
            const isPopular = Boolean(plan.popular);

            return (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 24, scale: 0.98 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="h-full flex"
              >
                <TiltCard maxTilt={4} glare={true} className="w-full h-full flex">
                  <SpotlightCard
                    spotlightColor={isPopular ? "rgba(124, 92, 255, 0.22)" : "rgba(124, 92, 255, 0.12)"}
                    spotlightSize={380}
                    className={`relative w-full rounded-3xl p-6 sm:p-8 flex flex-col justify-between transition-all ${
                      isPopular
                        ? "bg-[#10101D] border border-[#7C5CFF]/65 shadow-[0_24px_70px_-20px_rgba(124,92,255,0.35)]"
                        : "glass-card"
                    }`}
                  >
                    {isPopular && (
                      <BorderBeam size={220} duration={7} colorFrom="#7C5CFF" colorTo="#00F0FF" />
                    )}

                    <div className="relative z-10">
                      <div className="flex items-center justify-between gap-2 mb-4">
                        <h3 className="font-heading text-xl font-bold text-[#F5F3EE]">
                          {plan.name}
                        </h3>
                        {isPopular && (
                          <span className="px-2.5 py-0.5 rounded-full bg-[#7C5CFF]/20 border border-[#7C5CFF]/45 text-[10px] font-mono uppercase tracking-wider text-[#A28BFF]">
                            Most Popular
                          </span>
                        )}
                      </div>

                      <p className="text-xs text-[#A4A6BA] leading-relaxed min-h-[34px] mb-6">
                        {plan.tagline}
                      </p>

                      <div className="pb-6 mb-6 border-b border-white/[0.08]">
                        <div className="flex items-baseline gap-2">
                          <span className="font-heading text-4xl font-bold text-[#F5F3EE]">
                            {plan.price}
                          </span>
                          <span className="text-xs font-mono text-[#6B6B82]">+ 18% GST</span>
                        </div>
                        <span className="text-[11px] font-mono text-[#E2C792] block mt-1.5">
                          Fixed milestone • 100% source code handover
                        </span>
                      </div>

                      <div className="grid grid-cols-2 gap-2.5 mb-6">
                        <div className="p-2.5 rounded-xl bg-[#030307] border border-white/[0.07] flex items-center gap-2">
                          <Clock className="w-3.5 h-3.5 text-[#A28BFF] shrink-0" />
                          <div>
                            <div className="text-[9.5px] font-mono text-[#6B6B82] uppercase">Timeline</div>
                            <div className="text-[11px] font-medium text-[#F5F3EE]">{plan.deliveryTime}</div>
                          </div>
                        </div>
                        <div className="p-2.5 rounded-xl bg-[#030307] border border-white/[0.07] flex items-center gap-2">
                          <RefreshCw className="w-3.5 h-3.5 text-[#A28BFF] shrink-0" />
                          <div>
                            <div className="text-[9.5px] font-mono text-[#6B6B82] uppercase">Revisions</div>
                            <div className="text-[11px] font-medium text-[#F5F3EE]">{plan.revisions}</div>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-2.5 mb-8">
                        {plan.features.map((feature) => (
                          <div key={feature} className="flex items-start gap-2.5 text-xs text-[#D1D1DE]">
                            <Check className="w-3.5 h-3.5 text-[#7C5CFF] shrink-0 mt-0.5" />
                            <span className="leading-snug">{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <button
                      type="button"
                      onMouseEnter={() => sounds.playHover()}
                      onClick={() => {
                        sounds.playClick();
                        onSelectPlan(`${plan.name} (${plan.price})`);
                      }}
                      className={`relative z-10 w-full py-3.5 rounded-xl font-heading text-xs uppercase tracking-wider font-semibold cursor-pointer flex items-center justify-center gap-2 transition-all ${
                        isPopular
                          ? "violet-glow-btn btn-shimmer text-white"
                          : "bg-[#030307] hover:bg-[#10101D] text-[#F5F3EE] border border-white/[0.1] hover:border-[#7C5CFF]/50"
                      }`}
                    >
                      <span>Send Enquiry</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </SpotlightCard>
                </TiltCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
