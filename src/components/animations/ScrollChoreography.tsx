"use client";

import { ReactNode, useEffect, useRef, useState } from "react";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
  useAnimationFrame,
  useMotionValue,
  MotionValue,
} from "framer-motion";

/**
 * Apple-style Scroll-to-Straighten 3D Perspective Container.
 * Starts tilted back in 3D space and smoothly straightens + scales up as you scroll into view.
 */
export function ScrollStraighten3D({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "center center"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 22,
    mass: 0.4,
  });

  const rotateX = useTransform(smoothProgress, [0, 1], [14, 0]);
  const scale = useTransform(smoothProgress, [0, 1], [0.9, 1]);
  const y = useTransform(smoothProgress, [0, 1], [55, 0]);
  const opacity = useTransform(smoothProgress, [0, 0.35, 1], [0.45, 0.9, 1]);

  return (
    <div ref={ref} style={{ perspective: "1300px" }} className={className}>
      <motion.div
        style={{
          rotateX,
          scale,
          y,
          opacity,
          transformStyle: "preserve-3d",
        }}
      >
        {children}
      </motion.div>
    </div>
  );
}

/**
 * Scroll-Linked Depth Parallax Wrapper.
 * Shifts element vertically at a custom scroll speed offset (negative = faster upward).
 */
export function ScrollParallax({
  children,
  offset = 45,
  className = "",
}: {
  children: ReactNode;
  offset?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [offset, -offset]);

  return (
    <motion.div ref={ref} style={{ y }} className={className}>
      {children}
    </motion.div>
  );
}

/**
 * Apple / Linear-Style Scroll-Scrubbed Word-by-Word Illumination.
 * Words start dimmed and light up sequentially as the user scrolls past.
 */
export function ScrollWordReveal({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) {
  const containerRef = useRef<HTMLParagraphElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.88", "end 0.48"],
  });

  const words = text.split(" ");

  return (
    <p ref={containerRef} className={`flex flex-wrap gap-x-[0.32em] gap-y-1 ${className}`}>
      {words.map((word, i) => {
        const start = i / words.length;
        const end = Math.min(1, start + 1.4 / words.length);
        return (
          <WordToken
            key={`${word}-${i}`}
            word={word}
            progress={scrollYProgress}
            range={[start, end]}
          />
        );
      })}
    </p>
  );
}

function WordToken({
  word,
  progress,
  range,
}: {
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.22, 1]);
  const color = useTransform(progress, range, ["#6B7280", "#F8FAFC"]);

  return (
    <motion.span style={{ opacity, color }} className="inline-block transition-none">
      {word}
    </motion.span>
  );
}

/**
 * Scroll-Velocity Driven Kinetic Ribbon.
 * Continuously glides horizontally, accelerates proportionally to scroll speed,
 * reverses cleanly when scrolling up, and adds subtle velocity skew.
 */
export function ScrollVelocityRibbon({
  children,
  baseVelocity = -3.2,
  className = "",
}: {
  children: ReactNode;
  baseVelocity?: number;
  className?: string;
}) {
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 350,
  });

  const velocityFactor = useTransform(smoothVelocity, [0, 1000], [0, 2.8], {
    clamp: false,
  });
  const skewX = useTransform(smoothVelocity, [-1600, 0, 1600], [-5, 0, 5]);

  const directionRef = useRef(1);

  useAnimationFrame((_, delta) => {
    const dt = Math.min(delta, 50) / 1000;
    let moveBy = directionRef.current * baseVelocity * dt;

    const vf = velocityFactor.get();
    if (vf < 0) directionRef.current = -1;
    else if (vf > 0) directionRef.current = 1;

    moveBy += directionRef.current * moveBy * Math.min(Math.abs(vf), 3.2);

    let next = baseX.get() + moveBy;
    // Wrap seamlessly between -50% and 0% (expects 2x or 4x duplicated track)
    if (next <= -50) next += 50;
    if (next > 0) next -= 50;
    baseX.set(next);
  });

  const xPercent = useTransform(baseX, (v) => `${v}%`);

  return (
    <div className={`overflow-hidden whitespace-nowrap ${className}`}>
      <motion.div
        style={{ x: xPercent, skewX }}
        className="flex w-max items-center will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
}

const CHAPTERS = [
  { id: "", code: "00", label: "Studio" },
  { id: "services", code: "01", label: "Craft" },
  { id: "work", code: "02", label: "Work" },
  { id: "apps", code: "03", label: "Apps" },
  { id: "why-us", code: "04", label: "Edge" },
  { id: "process", code: "05", label: "Flow" },
  { id: "tech-stack", code: "06", label: "Stack" },
  { id: "founder", code: "07", label: "Lead" },
  { id: "pricing", code: "09", label: "Plans" },
  { id: "contact", code: "12", label: "Talk" },
];

/**
 * Floating Right-Edge Scroll Telemetry & Chapter Navigation HUD.
 */
export function ScrollChapterHUD() {
  const { scrollYProgress } = useScroll();
  const [percent, setPercent] = useState(0);
  const [activeChapter, setActiveChapter] = useState("00");

  useEffect(() => {
    const unsub = scrollYProgress.on("change", (v) => {
      setPercent(Math.round(v * 100));
    });

    const onScroll = () => {
      const mid = window.scrollY + window.innerHeight * 0.4;
      let current = "00";
      for (const ch of CHAPTERS) {
        if (!ch.id) continue;
        const el = document.getElementById(ch.id);
        if (el && el.offsetTop <= mid) {
          current = ch.code;
        }
      }
      setActiveChapter(current);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      unsub();
      window.removeEventListener("scroll", onScroll);
    };
  }, [scrollYProgress]);

  const jumpTo = (id: string) => {
    if (!id) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="fixed right-3 xl:right-5 top-1/2 -translate-y-1/2 z-30 hidden xl:flex flex-col items-end gap-2 select-none">
      {/* Live Depth Percentage Readout */}
      <div className="px-2 py-1 rounded-lg bg-[#080814]/80 border border-white/10 backdrop-blur-md text-[9px] font-mono text-[#00F0FF] tabular-nums mb-1">
        {String(percent).padStart(2, "0")}%
      </div>

      {/* Chapter Rail */}
      <div className="flex flex-col items-end gap-1.5 py-2 px-1.5 rounded-2xl bg-[#070712]/70 border border-white/[0.08] backdrop-blur-md">
        {CHAPTERS.map((ch) => {
          const isActive = activeChapter === ch.code;
          return (
            <button
              key={ch.code}
              type="button"
              onClick={() => jumpTo(ch.id)}
              className="group flex items-center gap-2 py-0.5 px-1 cursor-pointer focus:outline-none"
              title={`${ch.code} // ${ch.label}`}
            >
              <span
                className={`text-[9px] font-mono uppercase tracking-wider transition-all ${
                  isActive
                    ? "text-white font-bold opacity-100"
                    : "text-zinc-500 opacity-0 group-hover:opacity-100"
                }`}
              >
                {ch.label}
              </span>
              <span
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  isActive
                    ? "w-5 bg-[#00F0FF] shadow-[0_0_10px_#00F0FF]"
                    : "w-1.5 bg-white/25 group-hover:bg-white/60"
                }`}
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}
