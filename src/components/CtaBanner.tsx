"use client";

import { Sparkles, ArrowRight, MessageSquare } from "lucide-react";
import Image from "next/image";
import BorderBeam from "./animations/BorderBeam";

interface CtaBannerProps {
  onOpenQuoteModal: () => void;
}

export default function CtaBanner({ onOpenQuoteModal }: CtaBannerProps) {
  return (
    <section className="relative py-24 sm:py-32 border-t border-white/[0.08] overflow-hidden">
      {/* Background Cyber Grid */}
      <div className="absolute inset-0 bg-cyber-grid opacity-25 pointer-events-none" />

      {/* Massive Radiant Violet Nebula */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[850px] h-[500px] bg-gradient-to-r from-[#7C5CFF]/25 via-[#00F0FF]/15 to-purple-800/25 rounded-full blur-[170px] pointer-events-none animate-pulse-glow" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        {/* Card Box with glowing borders and traveling BorderBeam */}
        <div className="glass-card rounded-3xl p-8 sm:p-14 md:p-16 border border-[#7C5CFF]/40 shadow-[0_0_80px_rgba(124,92,255,0.3)] relative overflow-hidden group">
          {/* Animated perimeter laser */}
          <BorderBeam size={280} duration={7} colorFrom="#00F0FF" colorTo="#7C5CFF" />

          {/* Subtle logo silhouette in background */}
          <div className="absolute -right-10 -bottom-10 w-64 h-64 opacity-5 pointer-events-none select-none group-hover:scale-110 transition-transform duration-700">
            <Image src="/logo.png" alt="Emblem" fill className="object-contain" />
          </div>

          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/[0.06] border border-white/15 text-white text-[11px] font-mono tracking-widest uppercase mb-6">
            <Sparkles className="w-3.5 h-3.5 text-[#00F0FF]" />
            <span>Taking New Projects for Q4 2026</span>
          </div>

          <h2 className="font-display text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white uppercase leading-[1.02] mb-6">
            Let’s Sculpt Something{" "}
            <span className="text-silver-violet block sm:inline">
              Extraordinary.
            </span>
          </h2>

          <p className="text-base sm:text-lg text-[#A1A1B5] max-w-2xl mx-auto mb-10 leading-relaxed">
            Stop losing potential customers to slow, outdated websites and clunky apps. Partner with Techlifa Technologies and ship an unstoppable digital product.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={onOpenQuoteModal}
              className="violet-glow-btn btn-shimmer inline-flex items-center justify-center gap-3 px-8 py-4 rounded-xl font-heading text-sm uppercase tracking-wider font-semibold text-white cursor-pointer group"
            >
              <span>Start Your Project</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>

            <a
              href="https://wa.me/919580849709?text=Hello%20Techlifa%20Technologies,%20I%20am%20interested%20in%20building%20a%20project%20with%20your%20team."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl font-heading text-sm uppercase tracking-wider font-semibold text-white bg-[#25D366]/10 hover:bg-[#25D366]/20 border border-[#25D366]/40 hover:border-[#25D366] transition-all duration-300 cursor-pointer shadow-[0_0_20px_rgba(37,211,102,0.25)] hover:scale-102"
            >
              <MessageSquare className="w-4 h-4 text-[#25D366]" />
              <span>Instant Chat on WhatsApp</span>
            </a>
          </div>

          <div className="mt-8 text-xs font-mono text-zinc-400">
            Average response time: under 15 minutes during business hours
          </div>
        </div>
      </div>
    </section>
  );
}
