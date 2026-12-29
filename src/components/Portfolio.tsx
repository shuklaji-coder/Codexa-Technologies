"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize2,
  ArrowUpRight,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Smartphone,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { projectsData, ProjectData } from "@/data/projectsData";
import SpotlightCard from "./animations/SpotlightCard";
import BorderBeam from "./animations/BorderBeam";
import { ScrollStraighten3D } from "./animations/ScrollChoreography";
import { sounds } from "@/utils/soundEffects";

interface PortfolioProps {
  onSelectProject: (title: string) => void;
}

export default function Portfolio({ onSelectProject }: PortfolioProps) {
  const [activeId, setActiveId] = useState<ProjectData["id"]>("mits-sadhana");
  const [activeTab, setActiveTab] = useState<"overview" | "architecture" | "impact">("overview");
  const activeProject = projectsData.find((p) => p.id === activeId) || projectsData[0];

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const showcaseRef = useRef<HTMLDivElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);

  useEffect(() => {
    if (!videoRef.current) return;
    videoRef.current.currentTime = 0;
    const playPromise = videoRef.current.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => setIsPlaying(true))
        .catch(() => {
          if (videoRef.current) {
            videoRef.current.muted = true;
            setIsMuted(true);
            videoRef.current.play().catch(() => {});
          }
        });
    }
  }, [activeId]);

  const togglePlay = () => {
    if (!videoRef.current) return;
    sounds.playClick();
    if (videoRef.current.paused) {
      videoRef.current.play();
      setIsPlaying(true);
    } else {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!videoRef.current) return;
    sounds.playClick();
    videoRef.current.muted = !videoRef.current.muted;
    setIsMuted(videoRef.current.muted);
  };

  const toggleFullscreen = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!showcaseRef.current) return;
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    } else {
      showcaseRef.current.requestFullscreen().catch(() => {});
    }
  };

  return (
    <section id="work" className="relative py-24 sm:py-32 border-t border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header + Floating Pill Switcher Row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 pb-8 border-b border-white/[0.08]"
        >
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.22em] text-[#A28BFF] mb-3.5">
              <span className="w-5 h-[1px] bg-[#A28BFF]" />
              <span>01 // Selected Works</span>
            </div>

            <h2 className="font-heading text-3xl sm:text-5xl font-bold tracking-[-0.025em] text-[#F5F3EE] leading-[1.05]">
              Flagship builds shipped{" "}
              <span className="text-violet-gradient">to production.</span>
            </h2>
          </div>

          {/* Segmented Project Switcher Dock */}
          <div className="inline-flex flex-wrap gap-1.5 p-1.5 rounded-2xl bg-[#090912] border border-white/[0.09] self-start lg:self-auto">
            {projectsData.map((project, idx) => {
              const isSelected = project.id === activeId;
              return (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => {
                    sounds.playClick();
                    setActiveId(project.id);
                    setActiveTab("overview");
                  }}
                  className={`relative px-4 py-2.5 rounded-xl text-xs font-mono transition-colors cursor-pointer ${
                    isSelected ? "text-white font-semibold" : "text-[#A4A6BA] hover:text-[#F5F3EE]"
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="workDockPill"
                      transition={{ type: "spring", stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-xl bg-[#7C5CFF] shadow-[0_8px_24px_rgba(124,92,255,0.45)]"
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-2">
                    <span className="opacity-65">0{idx + 1}</span>
                    <span>{project.shortName}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Scroll-to-Straighten 3D Perspective Stage */}
        <ScrollStraighten3D>
          <SpotlightCard
            spotlightColor="rgba(124, 92, 255, 0.16)"
            spotlightSize={500}
            className="rounded-3xl"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={activeProject.id}
                initial={{ opacity: 0, y: 16, scale: 0.985 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -12, scale: 0.985 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="glass-card rounded-3xl p-5 sm:p-8 lg:p-10 relative overflow-hidden"
              >
                <BorderBeam size={280} duration={10} colorFrom="#7C5CFF" colorTo="#00F0FF" />

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start relative z-10">
                  {/* Left 7 Cols: Cinema Browser + Impact Tiles */}
                  <div className="lg:col-span-7 space-y-5">
                    <div
                      ref={showcaseRef}
                      onClick={togglePlay}
                      className="rounded-2xl overflow-hidden bg-[#030307] border border-white/[0.1] shadow-[0_28px_70px_rgba(0,0,0,0.9)] cursor-pointer group relative"
                    >
                      <div className="flex items-center justify-between px-4 py-2.5 bg-[#090912] border-b border-white/[0.07]">
                        <div className="flex items-center gap-1.5">
                          <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
                          <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
                          <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
                        </div>

                        <div className="px-3 py-1 rounded-md bg-[#030307] border border-white/[0.07] text-[10px] font-mono text-[#A4A6BA] truncate max-w-[200px] sm:max-w-xs">
                          {activeProject.browserUrl}
                        </div>

                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={toggleMute}
                            className="p-1.5 rounded-md hover:bg-white/[0.07] text-[#A4A6BA] hover:text-[#F5F3EE] transition-colors cursor-pointer"
                            aria-label={isMuted ? "Unmute demo video" : "Mute demo video"}
                          >
                            {isMuted ? (
                              <VolumeX className="w-3.5 h-3.5" />
                            ) : (
                              <Volume2 className="w-3.5 h-3.5 text-[#00F0FF]" />
                            )}
                          </button>
                          <button
                            type="button"
                            onClick={toggleFullscreen}
                            className="p-1.5 rounded-md hover:bg-white/[0.07] text-[#A4A6BA] hover:text-[#F5F3EE] transition-colors cursor-pointer"
                            aria-label="Toggle fullscreen"
                          >
                            <Maximize2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                      <div className="relative aspect-video bg-[#030307]">
                        <video
                          ref={videoRef}
                          src={activeProject.videoSrc}
                          autoPlay
                          loop
                          muted={isMuted}
                          playsInline
                          preload="metadata"
                          className="w-full h-full object-cover"
                        />

                        {/* Play / Pause Overlay */}
                        <div
                          className={`absolute inset-0 flex items-center justify-center bg-black/35 transition-opacity duration-200 ${
                            isPlaying ? "opacity-0 group-hover:opacity-100" : "opacity-100"
                          }`}
                        >
                          <div className="w-14 h-14 rounded-full bg-[#090912]/90 border border-white/25 flex items-center justify-center text-[#F5F3EE] shadow-2xl group-hover:scale-110 transition-transform">
                            {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 ml-0.5" />}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* 3 Impact Metric Cards */}
                    <div className="grid grid-cols-3 gap-3">
                      {activeProject.impactStats.map((stat, sIdx) => (
                        <motion.div
                          key={stat.label}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.08 + sIdx * 0.06 }}
                          whileHover={{ y: -3 }}
                          className="p-3.5 sm:p-4 rounded-2xl bg-[#030307]/85 border border-white/[0.07] hover:border-[#E2C792]/35 transition-colors"
                        >
                          <div className="font-heading text-lg sm:text-2xl font-bold text-[#E2C792]">
                            {stat.stat}
                          </div>
                          <div className="text-[10.5px] sm:text-xs font-mono text-[#A4A6BA] mt-0.5">
                            {stat.label}
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  {/* Right 5 Cols: Story, Tabs & Actions */}
                  <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                        <span className="inline-flex items-center gap-1.5 text-[10.5px] font-mono uppercase tracking-widest text-[#00F0FF]">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#00F0FF] animate-pulse" />
                          {activeProject.statusBadge}
                        </span>

                        {activeProject.liveUrl && (
                          <a
                            href={activeProject.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-[11px] font-mono text-[#F5F3EE] hover:text-[#A28BFF] transition-colors"
                          >
                            <span>Visit Live Site</span>
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        )}
                      </div>

                      <h3 className="font-heading text-2xl sm:text-3xl font-bold text-[#F5F3EE] leading-tight mb-3">
                        {activeProject.headline}
                      </h3>

                      <p className="text-sm text-[#A4A6BA] leading-relaxed mb-6">
                        {activeProject.description}
                      </p>

                      <div className="inline-flex p-1 rounded-xl bg-[#030307] border border-white/[0.08] mb-5">
                        {(["overview", "architecture", "impact"] as const).map((tab) => {
                          const active = activeTab === tab;
                          return (
                            <button
                              key={tab}
                              type="button"
                              onClick={() => {
                                sounds.playClick();
                                setActiveTab(tab);
                              }}
                              className={`relative px-3.5 py-1.5 rounded-lg text-[11px] font-mono uppercase tracking-wider transition-colors cursor-pointer ${
                                active ? "text-white font-semibold" : "text-[#A4A6BA] hover:text-[#F5F3EE]"
                              }`}
                            >
                              {active && (
                                <motion.span
                                  layoutId="portfolioTabPill"
                                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                                  className="absolute inset-0 rounded-lg bg-[#7C5CFF]"
                                />
                              )}
                              <span className="relative z-10">{tab}</span>
                            </button>
                          );
                        })}
                      </div>

                      <AnimatePresence mode="wait">
                        <motion.div
                          key={activeTab}
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -6 }}
                          transition={{ duration: 0.2 }}
                        >
                          {activeTab === "overview" && (
                            <div className="space-y-2.5">
                              {activeProject.capabilities.map((cap) => (
                                <div key={cap} className="flex items-start gap-2.5 text-sm text-[#F5F3EE]">
                                  <CheckCircle2 className="w-4 h-4 text-[#7C5CFF] shrink-0 mt-0.5" />
                                  <span>{cap}</span>
                                </div>
                              ))}
                            </div>
                          )}

                          {activeTab === "architecture" && (
                            <div className="space-y-3">
                              {activeProject.architectureDetails.map((detail) => (
                                <div
                                  key={detail.title}
                                  className="p-3.5 rounded-xl bg-[#030307]/75 border border-white/[0.07]"
                                >
                                  <div className="text-xs font-heading font-semibold text-[#F5F3EE] mb-1">
                                    {detail.title}
                                  </div>
                                  <div className="text-xs text-[#A4A6BA] leading-relaxed">
                                    {detail.desc}
                                  </div>
                                </div>
                              ))}
                            </div>
                          )}

                          {activeTab === "impact" && (
                            <div className="space-y-3">
                              {activeProject.impactStats.map((item) => (
                                <div
                                  key={item.label}
                                  className="p-3.5 rounded-xl bg-[#030307]/75 border border-white/[0.07]"
                                >
                                  <div className="flex items-baseline gap-2 mb-1">
                                    <span className="font-heading text-base font-bold text-[#E2C792]">
                                      {item.stat}
                                    </span>
                                    <span className="text-xs font-mono text-[#F5F3EE]">{item.label}</span>
                                  </div>
                                  <p className="text-xs text-[#A4A6BA] leading-relaxed">{item.desc}</p>
                                </div>
                              ))}
                            </div>
                          )}
                        </motion.div>
                      </AnimatePresence>

                      <div className="mt-6 pt-5 border-t border-white/[0.07] flex flex-wrap gap-1.5">
                        {activeProject.techStack.map((tech) => (
                          <span
                            key={tech}
                            className="px-2.5 py-1 rounded-md bg-[#030307] border border-white/[0.07] text-[10.5px] font-mono text-[#A4A6BA]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      {activeProject.appLinks && (
                        <div className="mt-4 flex flex-wrap gap-2">
                          {activeProject.appLinks.map((app) => (
                            <a
                              key={app.label}
                              href={app.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#030307] border border-white/[0.1] hover:border-[#00F0FF]/50 text-[11px] font-mono text-[#F5F3EE] transition-colors"
                            >
                              <Smartphone className="w-3.5 h-3.5 text-[#00F0FF]" />
                              <span>{app.badge}</span>
                              <ArrowUpRight className="w-3 h-3 text-[#6B6B82]" />
                            </a>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="flex flex-col sm:flex-row gap-3 pt-2">
                      <button
                        type="button"
                        onClick={() => {
                          sounds.playClick();
                          onSelectProject(activeProject.ctaTitle);
                        }}
                        className="violet-glow-btn btn-shimmer flex-1 py-3.5 px-5 rounded-xl font-heading text-xs uppercase tracking-wider font-semibold text-white inline-flex items-center justify-center gap-2 cursor-pointer"
                      >
                        <span>Send Enquiry</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>

                      <Link
                        href={`/work/${activeProject.id}`}
                        className="py-3.5 px-5 rounded-xl bg-[#030307] hover:bg-[#10101D] border border-white/[0.1] hover:border-[#7C5CFF]/50 font-heading text-xs uppercase tracking-wider font-semibold text-[#F5F3EE] inline-flex items-center justify-center gap-1.5 transition-colors"
                      >
                        <span>Case Study</span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-[#A28BFF]" />
                      </Link>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </SpotlightCard>
        </ScrollStraighten3D>
      </div>
    </section>
  );
}
