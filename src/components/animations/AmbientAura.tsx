"use client";

import { useEffect } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

/**
 * Interactive pointer-following ambient violet/cyan spotlight
 * layered behind page content on desktop devices.
 */
export default function AmbientAura() {
  const mouseX = useMotionValue(-600);
  const mouseY = useMotionValue(-600);

  const springX = useSpring(mouseX, { stiffness: 90, damping: 24, mass: 0.5 });
  const springY = useSpring(mouseY, { stiffness: 90, damping: 24, mass: 0.5 });

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const handleMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    window.addEventListener("mousemove", handleMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMove);
  }, [mouseX, mouseY]);

  return (
    <div
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden hidden md:block"
      aria-hidden="true"
    >
      <motion.div
        style={{
          x: springX,
          y: springY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        className="w-[540px] h-[540px] rounded-full opacity-[0.11] blur-[120px] bg-[radial-gradient(circle,#7C5CFF_0%,#00F0FF_45%,transparent_72%)]"
      />
    </div>
  );
}
