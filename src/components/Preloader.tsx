"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { sounds } from "@/utils/soundEffects";
import { Sparkles, Volume2, ArrowUpRight } from "lucide-react";

export default function Preloader() {
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);
  const dismissedRef = useRef(false);
  const hasSpokenRef = useRef(false);

  const triggerWelcomeVoice = () => {
    if (hasSpokenRef.current) return;
    hasSpokenRef.current = true;
    try {
      sounds.speak("Hello, welcome to Techlifa.");
    } catch {}
  };

  const handleDismiss = () => {
    if (dismissedRef.current) return;
    dismissedRef.current = true;
    setProgress(100);
    triggerWelcomeVoice();

    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent("techlifa-enter"));
    }

    setTimeout(() => {
      setLoading(false);
    }, 240);
  };

  useEffect(() => {
    const voiceTimer = setTimeout(() => {
      triggerWelcomeVoice();
    }, 200);

    const handleFirstGesture = () => {
      triggerWelcomeVoice();
    };

    window.addEventListener("pointerdown", handleFirstGesture, { once: true, passive: true });
    window.addEventListener("touchstart", handleFirstGesture, { once: true, passive: true });
    window.addEventListener("click", handleFirstGesture, { once: true, passive: true });

    const startTime = Date.now();
    const duration = 2200;

    const interval = setInterval(() => {
      if (dismissedRef.current) {
        clearInterval(interval);
        return;
      }

      const elapsed = Date.now() - startTime;
      const rawProgress = Math.min(100, Math.floor((elapsed / duration) * 100));
      const eased = Math.min(
        100,
        Math.floor(
          rawProgress < 35
            ? rawProgress * 1.15
            : rawProgress < 80
            ? rawProgress * 0.96
            : rawProgress
        )
      );

      setProgress((prev) => Math.max(prev, eased));

      if (elapsed >= duration) {
        clearInterval(interval);
        setProgress(100);
        setTimeout(handleDismiss, 200);
      }
    }, 30);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Enter" || e.key === " " || e.key === "Escape") {
        handleDismiss();
      }
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      clearTimeout(voiceTimer);
      clearInterval(interval);
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("pointerdown", handleFirstGesture);
      window.removeEventListener("touchstart", handleFirstGesture);
      window.removeEventListener("click", handleFirstGesture);
    };
  }, []);

  const getStatusLine = () => {
    if (progress < 25) return "INITIALIZING 3D WEBGL ATELIER";
    if (progress < 55) return "COMPILING IRIDESCENT SHADERS";
    if (progress < 85) return "MOUNTING SPATIAL STAGE • MUMBAI";
    return "STUDIO READY • WELCOME TO TECHLIFA";
  };

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          key="preloader"
          onClick={handleDismiss}
          onTouchEnd={handleDismiss}
          initial={{ opacity: 1 }}
          exit={{
            clipPath: "inset(0 0 100% 0)",
            transition: { duration: 0.85, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[#030307] text-white cursor-pointer select-none overflow-hidden h-[100dvh] w-full max-w-[100vw] px-5 py-6 sm:px-10 sm:py-8"
          style={{ touchAction: "manipulation", clipPath: "inset(0 0 0% 0)" }}
          title="Tap anywhere to enter"
        >
          {/* Ambient Spatial Glow */}
          <div className="absolute inset-0 bg-cyber-grid opacity-25 pointer-events-none" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[540px] h-[540px] rounded-full bg-[radial-gradient(circle,rgba(124,92,255,0.22)_0%,rgba(0,240,255,0.08)_45%,transparent_72%)] blur-3xl pointer-events-none" />

          {/* Top Bar */}
          <div className="relative z-10 flex items-center justify-between text-[10px] sm:text-xs font-mono tracking-widest uppercase text-zinc-400">
            <div className="flex items-center gap-2.5">
              <span className="w-2 h-2 rounded-full bg-[#00F0FF] animate-pulse" />
              <span className="text-white font-semibold">TECHLIFA STUDIO</span>
              <span className="hidden sm:inline text-zinc-600">//</span>
              <span className="hidden sm:inline">19.0760° N, 72.8777° E</span>
            </div>

            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 text-[10px]">
              <Volume2 className="w-3 h-3 text-[#A28BFF]" />
              <span className="text-zinc-200">VOICE GREETING ACTIVE</span>
            </div>
          </div>

          {/* Center Editorial Lockup */}
          <div className="relative z-10 my-auto flex flex-col items-center text-center">
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="relative mb-6"
            >
              <div className="absolute -inset-4 rounded-full border border-dashed border-[#7C5CFF]/35 animate-spin-slow" />
              <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl overflow-hidden border border-white/20 bg-[#0A0A14] p-1.5 shadow-[0_0_50px_rgba(124,92,255,0.45)] relative">
                <div className="relative w-full h-full rounded-xl overflow-hidden">
                  <Image
                    src="/logo.png"
                    alt="Techlifa Studio"
                    fill
                    priority
                    className="object-cover"
                  />
                </div>
              </div>
            </motion.div>

            <h1 className="font-display text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white uppercase">
              TECHLIFA<span className="text-[#7C5CFF]">.</span>
            </h1>
            <p className="font-mono text-[10px] sm:text-xs tracking-[0.35em] text-zinc-400 uppercase mt-2">
              3D CREATIVE DIGITAL STUDIO • MUMBAI
            </p>

            {/* Enter CTA */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleDismiss();
              }}
              className="mt-8 group inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-white text-black font-heading text-xs font-bold uppercase tracking-widest hover:bg-[#A28BFF] hover:text-white transition-all duration-300 shadow-[0_0_30px_rgba(255,255,255,0.2)] cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Enter Experience</span>
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </button>
          </div>

          {/* Bottom Oversized Kinetic Counter + Progress Hairline */}
          <div className="relative z-10 space-y-3">
            <div className="flex items-end justify-between gap-4">
              <div className="font-mono text-[10px] sm:text-xs text-zinc-400 tracking-widest uppercase">
                <span className="text-[#00F0FF] mr-2">●</span>
                {getStatusLine()}
              </div>

              <div className="font-display text-5xl sm:text-7xl md:text-8xl font-extrabold leading-none tracking-tighter text-white tabular-nums">
                {String(progress).padStart(2, "0")}
                <span className="text-xl sm:text-3xl text-[#7C5CFF] ml-1">%</span>
              </div>
            </div>

            <div className="w-full h-[2px] bg-white/10 overflow-hidden">
              <div
                style={{ width: `${progress}%` }}
                className="h-full bg-gradient-to-r from-[#7C5CFF] via-[#00F0FF] to-white transition-all duration-75"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
