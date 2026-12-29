"use client";

import { useState } from "react";
import {
  ArrowRight,
  ExternalLink,
  CheckCircle2,
  Copy,
  Check,
} from "lucide-react";
import { motion } from "framer-motion";
import { mobileAppsData } from "@/data/projectsData";
import TiltCard from "./animations/TiltCard";
import SpotlightCard from "./animations/SpotlightCard";
import { sounds } from "@/utils/soundEffects";

interface AppShowcaseProps {
  onOpenQuoteModal: () => void;
}

function GooglePlayLogo({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M3.609 1.814L13.793 12 3.61 22.186A1.854 1.854 0 0 1 3 20.875V3.125c0-.528.223-.998.609-1.311z"
        fill="#00E5FF"
      />
      <path
        d="M17.185 8.608L5.034.453C4.526.113 3.966.02 3.609 1.814L13.793 12l3.392-3.392z"
        fill="#00E676"
      />
      <path
        d="M17.185 15.392L13.793 12 3.61 22.186c.357 1.794.917 1.701 1.425 1.361l12.15-8.155z"
        fill="#FF1744"
      />
      <path
        d="M21.56 10.428l-4.375-2.82-3.392 3.392 3.392 3.392 4.375-2.82c1.026-.662 1.026-1.482 0-2.144z"
        fill="#FFEA00"
      />
    </svg>
  );
}

export default function AppShowcase({ onOpenQuoteModal }: AppShowcaseProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = (id: string, text: string) => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(text);
      setCopiedId(id);
      sounds.playClick();
      setTimeout(() => setCopiedId(null), 2200);
    }
  };

  return (
    <section id="apps" className="relative py-24 sm:py-32 border-t border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Animated Header */}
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
              <span>02 // Mobile Ecosystem</span>
            </div>

            <h2 className="font-heading text-3xl sm:text-5xl font-bold tracking-[-0.025em] text-[#F5F3EE] leading-[1.05]">
              Live on the{" "}
              <span className="text-champagne-gradient">Google Play Store.</span>
            </h2>
          </div>

          <p className="text-sm text-[#A4A6BA] leading-relaxed max-w-md">
            Production Android &amp; iOS applications engineered with real-time GPS telemetry, WebSockets, and instant UPI payouts.
          </p>
        </motion.div>

        {/* 3 Tilt + Spotlight Mobile App Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {mobileAppsData.map((app, index) => (
            <motion.div
              key={app.id}
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="h-full flex"
            >
              <TiltCard maxTilt={4} glare={true} className="w-full h-full flex">
                <SpotlightCard
                  spotlightColor="rgba(124, 92, 255, 0.16)"
                  spotlightSize={360}
                  className="glass-card w-full rounded-3xl p-6 sm:p-7 flex flex-col justify-between relative overflow-hidden"
                >
                  <div>
                    {/* Subtle Device Notch / Signal Bar */}
                    <div className="flex items-center justify-between px-3 py-2 mb-5 rounded-2xl bg-[#030307] border border-white/[0.07]">
                      <span className="inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider text-[#A4A6BA]">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#00F0FF] animate-pulse" />
                        {app.badgeText}
                      </span>

                      <div className="flex items-center gap-1">
                        <span className="w-1 h-2 rounded-full bg-[#7C5CFF]/60" />
                        <span className="w-1 h-2.5 rounded-full bg-[#7C5CFF]/80" />
                        <span className="w-1 h-3 rounded-full bg-[#00F0FF]" />
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span className="text-[11px] font-mono uppercase tracking-wider text-[#A28BFF]">
                        {app.roleTag}
                      </span>
                      <span className="font-mono text-xs font-semibold text-[#E2C792]">
                        {app.rating} • {app.downloads}
                      </span>
                    </div>

                    <div className="mb-4">
                      <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#F5F3EE]">
                        {app.name}
                      </h3>
                      <p className="text-xs font-mono text-[#6B6B82] mt-1">{app.headline}</p>
                    </div>

                    <p className="text-sm text-[#A4A6BA] leading-relaxed mb-5">
                      {app.description}
                    </p>

                    <div className="space-y-2 mb-6">
                      {app.features.map((feat) => (
                        <div key={feat} className="flex items-start gap-2 text-xs text-[#F5F3EE]/90">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#7C5CFF] shrink-0 mt-0.5" />
                          <span className="leading-snug">{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="flex flex-wrap gap-1.5 mb-5 pt-4 border-t border-white/[0.07]">
                      {app.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-0.5 rounded-md bg-[#030307] border border-white/[0.07] text-[10px] font-mono text-[#A4A6BA]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center gap-2">
                      <a
                        href={app.storeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => sounds.playClick()}
                        className="flex-1 py-3 px-4 rounded-xl bg-[#030307] hover:bg-[#10101D] border border-white/[0.1] hover:border-[#7C5CFF]/50 text-[#F5F3EE] text-xs font-heading font-semibold uppercase tracking-wider inline-flex items-center justify-center gap-2 transition-colors"
                      >
                        <GooglePlayLogo className="w-4 h-4 shrink-0" />
                        <span>Google Play</span>
                        <ExternalLink className="w-3.5 h-3.5 text-[#6B6B82]" />
                      </a>

                      {app.packageId && (
                        <button
                          type="button"
                          onClick={() => handleCopy(app.id, app.packageId!)}
                          className="p-3 rounded-xl bg-[#030307] hover:bg-[#10101D] border border-white/[0.1] text-[#A4A6BA] hover:text-[#F5F3EE] transition-colors cursor-pointer"
                          title={`Copy Package ID: ${app.packageId}`}
                          aria-label={`Copy package ID for ${app.name}`}
                        >
                          {copiedId === app.id ? (
                            <Check className="w-4 h-4 text-[#00F0FF]" />
                          ) : (
                            <Copy className="w-4 h-4" />
                          )}
                        </button>
                      )}
                    </div>
                  </div>
                </SpotlightCard>
              </TiltCard>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA Strip */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.5 }}
          className="mt-10 p-6 sm:p-8 rounded-3xl studio-surface flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5"
        >
          <div>
            <div className="font-heading text-lg sm:text-xl font-bold text-[#F5F3EE]">
              Planning an Android or iOS app launch?
            </div>
            <p className="text-xs sm:text-sm text-[#A4A6BA] mt-1">
              Get Play Store &amp; App Store submission, real-time APIs, and full source ownership.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              sounds.playClick();
              onOpenQuoteModal();
            }}
            className="violet-glow-btn btn-shimmer px-6 py-3.5 rounded-xl font-heading text-xs uppercase tracking-wider font-semibold text-white inline-flex items-center gap-2 shrink-0 cursor-pointer"
          >
            <span>Send Enquiry</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
