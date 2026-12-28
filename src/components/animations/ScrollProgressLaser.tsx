"use client";

import { motion, useScroll, useSpring } from "framer-motion";

export default function ScrollProgressLaser() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <div className="fixed top-0 left-0 right-0 z-50 h-[2px] pointer-events-none origin-left overflow-hidden">
      <div className="absolute inset-0 bg-white/[0.04]" />
      <motion.div
        className="h-full bg-gradient-to-r from-[#7C5CFF] via-[#00F0FF] to-[#E2C792] origin-left relative shadow-[0_0_12px_rgba(124,92,255,0.85)]"
        style={{ scaleX }}
      />
    </div>
  );
}
