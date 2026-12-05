"use client";

import { techMarquee } from "@/data/agencyData";
import {
  Code,
  Cpu,
  Layers,
  Database,
  Server,
  Smartphone,
  PenTool,
  Boxes,
  Sparkles,
  Terminal,
  Cloud,
} from "lucide-react";
import CyberTerminal from "./animations/CyberTerminal";
import TechSphere3D from "./animations/TechSphere3D";
import { ScrollVelocityRibbon } from "./animations/ScrollChoreography";

export default function TechStack() {
  const getTechIcon = (category: string) => {
    switch (category) {
      case "Framework":
      case "Frontend":
        return <Layers className="w-4 h-4 text-[#8B6CFF]" />;
      case "Backend":
      case "Database":
      case "Cache":
        return <Server className="w-4 h-4 text-[#8B6CFF]" />;
      case "Mobile":
        return <Smartphone className="w-4 h-4 text-[#8B6CFF]" />;
      case "Design":
        return <PenTool className="w-4 h-4 text-[#8B6CFF]" />;
      case "DevOps":
      case "Cloud":
      case "Hosting":
        return <Cloud className="w-4 h-4 text-[#8B6CFF]" />;
      default:
        return <Code className="w-4 h-4 text-[#8B6CFF]" />;
    }
  };

  // Double the list for infinite seamless marquee loop
  const marqueeItems = [...techMarquee, ...techMarquee];

  return (
    <section id="tech-stack" className="relative py-24 sm:py-28 border-t border-white/[0.08] overflow-hidden">
      {/* Background glow spot */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[300px] bg-[#7C5CFF]/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 mb-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-white/[0.08]">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.25em] text-[#A28BFF] mb-3">
              <span className="w-6 h-[1px] bg-[#A28BFF]" />
              <span>06 // ENGINEERING STACK</span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white uppercase leading-[1.02]">
              Modern Cloud &{" "}
              <span className="text-silver-violet">WebGL Foundation.</span>
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-[#A4A6BA] max-w-md">
            Battle-tested frameworks and GPU-accelerated rendering pipelines ensuring 99.99% uptime and sub-second responses.
          </p>
        </div>

        {/* Interactive 3D Rotating Tech Stack Globe & Architecture Inspector */}
        <div className="mt-10 sm:mt-12">
          <TechSphere3D />
        </div>

        {/* Live Interactive Cyber Terminal */}
        <div className="mt-10 sm:mt-14 px-2">
          <CyberTerminal />
        </div>
      </div>

      {/* Scroll-Velocity Driven Marquee Track 1 (Accelerates & Skews on Scroll) */}
      <div className="relative w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_15%,black_85%,transparent)]">
        <ScrollVelocityRibbon baseVelocity={-2.4} className="py-2">
          <div className="flex w-max gap-4 pr-4">
            {marqueeItems.map((tech, idx) => (
              <div
                key={idx}
                className="inline-flex items-center gap-3 px-5 py-3 rounded-xl bg-white/[0.03] border border-white/[0.08] hover:border-[#00F0FF]/50 hover:bg-white/[0.06] backdrop-blur-md transition-all group shrink-0"
              >
                <div className="p-2 rounded-lg bg-[#7C5CFF]/15 border border-[#7C5CFF]/25 group-hover:scale-110 transition-transform">
                  {getTechIcon(tech.category)}
                </div>
                <div className="flex flex-col text-left">
                  <span className="font-heading text-sm font-semibold text-white group-hover:text-silver-light">
                    {tech.name}
                  </span>
                  <span className="text-[10px] font-mono text-zinc-400">
                    {tech.category}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </ScrollVelocityRibbon>
      </div>

      {/* Scroll-Velocity Driven Marquee Track 2 (Opposite Direction) */}
      <div className="relative w-full overflow-hidden mt-4 [mask-image:linear-gradient(to_right,transparent,black_15%,black_85%,transparent)]">
        <ScrollVelocityRibbon baseVelocity={2.2} className="py-2">
          <div className="flex w-max gap-4 pr-4">
            {marqueeItems.map((tech, idx) => (
              <div
                key={`rev-${idx}`}
                className="inline-flex items-center gap-3 px-5 py-3 rounded-xl bg-white/[0.02] border border-white/[0.06] hover:border-[#7C5CFF]/45 hover:bg-white/[0.05] backdrop-blur-md transition-all group shrink-0"
              >
                <div className="p-2 rounded-lg bg-[#7C5CFF]/15 border border-[#7C5CFF]/25 group-hover:scale-110 transition-transform">
                  {getTechIcon(tech.category)}
                </div>
                <div className="flex flex-col text-left">
                  <span className="font-heading text-sm font-semibold text-white group-hover:text-silver-light">
                    {tech.name}
                  </span>
                  <span className="text-[10px] font-mono text-zinc-400">
                    {tech.category}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </ScrollVelocityRibbon>
      </div>
    </section>
  );
}
