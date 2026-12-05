"use client";

import { useState, useRef, useEffect } from "react";
import {
  Sparkles,
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize2,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Layers,
  Cpu,
  TrendingUp,
  Smartphone,
  Globe,
  Eye,
  ShieldCheck,
  Zap,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import TiltCard from "./animations/TiltCard";
import BorderBeam from "./animations/BorderBeam";
import TextScramble from "./animations/TextScramble";
import MagneticButton from "./animations/MagneticButton";
import { ScrollStraighten3D } from "./animations/ScrollChoreography";
import { sounds } from "@/utils/soundEffects";

interface PortfolioProps {
  onSelectProject: (title: string) => void;
}

interface ProjectData {
  id: "chaloji" | "mits-sadhana" | "cafewala";
  name: string;
  shortName: string;
  icon: string;
  pillBadge: string;
  tagline: string;
  subHeader: string;
  videoSrc: string;
  browserUrl: string;
  liveUrl?: string;
  statusBadge: string;
  clientBadge: string;
  headline: string;
  description: string;
  glowGradient: string;
  capabilities: string[];
  techStack: string[];
  architectureDetails: { title: string; desc: string }[];
  impactStats: { stat: string; label: string; desc: string }[];
  metrics: {
    value: string;
    label: string;
    colorClass: string;
  }[];
  appLinks?: { label: string; url: string; badge: string }[];
  ctaTitle: string;
  whatsappMessage: string;
}

const projects: ProjectData[] = [
  {
    id: "chaloji",
    name: "ChaloJi Mobility",
    shortName: "ChaloJi",
    icon: "🚕",
    pillBadge: "Live Web & 2 Apps ↗",
    tagline: "Next-Gen Cab Booking & Smart Mobility Platform",
    subHeader:
      "A high-scale urban mobility and cab booking ecosystem with live GPS tracking, dual Android apps for riders and driver partners, zero surge pricing, outstation rides, and instant dispatch.",
    videoSrc: "/chaloji-demo.mp4",
    browserUrl: "https://chalojii.in",
    liveUrl: "https://chalojii.in/",
    statusBadge: "LIVE IN PRODUCTION",
    clientBadge: "Client: ChaloJi Mobility",
    headline: "Next-Gen Cab Booking & Smart Mobility Ecosystem",
    description:
      "Techlifa Technologies engineered ChaloJi from the ground up—powering an end-to-end multi-tier mobility platform with dual Android apps (User Rider App + Driver Partner App), real-time live GPS tracking, zero surge pricing algorithms, and seamless outstation & wedding convoy bookings.",
    glowGradient: "from-emerald-500/25 via-teal-500/20 to-cyan-500/25",
    capabilities: [
      "Dual Mobile Apps (Rider App & Driver Partner App)",
      "Real-time GPS Tracking & Instant Dispatch Engine",
      "Zero-Surge Transparent Pricing Engine",
      "Outstation, Airport & Baraat Fleet Booking",
    ],
    techStack: [
      "Next.js 14",
      "React Native / Android",
      "Node.js",
      "MongoDB",
      "Socket.io / Live GPS",
      "Google Maps API",
      "Razorpay / UPI",
      "Cloud Architecture",
    ],
    architectureDetails: [
      {
        title: "Dual Native Android Ecosystem",
        desc: "Engineered separate Rider and Driver Partner applications with background geolocation and low-latency socket pings.",
      },
      {
        title: "Dynamic Fair-Price Algorithm",
        desc: "Custom zero-surge calculation engine ensuring fair earnings for drivers and transparent flat rates for passengers.",
      },
      {
        title: "Real-time Telemetry & Dispatch",
        desc: "Sub-2-second automated nearest-driver assignment with live vehicle position rendering on interactive maps.",
      },
    ],
    impactStats: [
      {
        stat: "1,420+",
        label: "Verified 5-Star Reviews",
        desc: "Consistently rated 4.9/5 by daily commuters and outstation riders.",
      },
      {
        stat: "0% Surge",
        label: "Fair Pricing Guarantee",
        desc: "Eliminated arbitrary surge charges, winning high consumer trust across UP.",
      },
      {
        stat: "100%",
        label: "Digital UPI Payouts",
        desc: "Instant automated daily settlement cycle directly to driver bank accounts.",
      },
    ],
    metrics: [
      {
        value: "1,420+",
        label: "5-Star Rides & Reviews",
        colorClass: "text-emerald-400",
      },
      {
        value: "0% Surge",
        label: "Fair & Transparent Pricing",
        colorClass: "text-cyan-400",
      },
    ],
    appLinks: [
      {
        label: "ChaloJi User App",
        url: "https://play.google.com/store/apps/details?id=com.rohan3543.chaloji",
        badge: "Play Store (Rider)",
      },
      {
        label: "ChaloJi Driver App",
        url: "https://play.google.com/store/apps/details?id=com.chaloji.driver",
        badge: "Play Store (Driver)",
      },
    ],
    ctaTitle: "ChaloJi - Smart Cab & Mobility Platform",
    whatsappMessage:
      "Hello Techlifa Technologies, I saw your live work on ChaloJi (https://chalojii.in) and want to build a ride-booking or mobility platform.",
  },
  {
    id: "mits-sadhana",
    name: "MITS Sadhana",
    shortName: "MITS Sadhana",
    icon: "🕉️",
    pillBadge: "Live Production ↗",
    tagline: "Vedic Spiritual Ecosystem & Ritual Booking",
    subHeader:
      "Where modern software engineering meets sacred Vedic traditions. A complete sanctuary featuring verified Pandit bookings, doorstep sacred Samagri delivery, 24/7 AI Spiritual Mentorship, and personalized daily Sadhana.",
    videoSrc: "/mits-sadhana.mp4",
    browserUrl: "https://mitssadhana.in",
    liveUrl: "https://mitssadhana.in/",
    statusBadge: "LIVE IN PRODUCTION",
    clientBadge: "Client: MITS Sadhana",
    headline: "AI-Powered Vedic Spiritual Platform & Pandit Booking Engine",
    description:
      "Techlifa Technologies engineered MITS Sadhana as an end-to-end spiritual technology sanctuary—bringing verified Pandit bookings for Havans & Poojas, doorstep sacred Samagri delivery kits, intelligent 24/7 Vedic AI mentorship, and seamless daily rituals with fast pan-India UPI payments.",
    glowGradient: "from-amber-500/25 via-purple-500/20 to-rose-500/25",
    capabilities: [
      "Online Pandit & Vedic Havan Booking",
      "Doorstep Sacred Samagri Delivery Kit",
      "24/7 AI Spiritual Guide & Shloka Insights",
      "Pan-India Razorpay / UPI Instant Checkout",
    ],
    techStack: [
      "React 19",
      "Node.js",
      "Express.js",
      "MongoDB",
      "AI Spiritual Mentor",
      "Razorpay / UPI",
      "Tailwind CSS",
      "Cloud CDN",
    ],
    architectureDetails: [
      {
        title: "24/7 Vedic AI Knowledge Engine",
        desc: "Custom intelligent conversational assistant providing authentic Vedic shloka explanations and ritual guidance.",
      },
      {
        title: "Verified Pandit Scheduling & Logistics",
        desc: "Automated booking calendar matching certified Purohits with devotee locations and specific auspicious muhurats.",
      },
      {
        title: "Sacred Kit E-Commerce & Delivery",
        desc: "Full checkout pipeline for pure Havan/Puja samagri with multi-tiered delivery tracking and UPI deep-linking.",
      },
    ],
    impactStats: [
      {
        stat: "10,000+",
        label: "Devotees Served Pan-India",
        desc: "Sacred Havans and daily sadhana sessions coordinated seamlessly.",
      },
      {
        stat: "99.98%",
        label: "Platform Reliability",
        desc: "Zero downtime during major auspicious festive peaks and holidays.",
      },
      {
        stat: "<800ms",
        label: "AI Mentor Response",
        desc: "Sub-second spiritual query resolution with contextual references.",
      },
    ],
    metrics: [
      {
        value: "10,000+",
        label: "Devotees & Rituals Coordinated",
        colorClass: "text-amber-400",
      },
      {
        value: "99.98%",
        label: "Platform Uptime & Sub-sec Speed",
        colorClass: "text-emerald-400",
      },
    ],
    ctaTitle: "MITS Sadhana - Vedic Spiritual Tech Platform",
    whatsappMessage:
      "Hello Techlifa Technologies, I saw your live work on MITS Sadhana (https://mitssadhana.in) and want to build a high-performance web platform.",
  },
  {
    id: "cafewala",
    name: "Cafewala",
    shortName: "Cafewala",
    icon: "☕",
    pillBadge: "Startup Demo",
    tagline: "High-Speed Hospitality & Quick Commerce Engine",
    subHeader:
      "A high-speed, modern cafe digital ordering and brand experience platform engineered for seamless customer engagement, real-time sync, and rapid checkout.",
    videoSrc: "/cafewala-showcase.mp4",
    browserUrl: "production-build://cafewala.app",
    statusBadge: "LAUNCHED & OPERATING",
    clientBadge: "Client: Cafewala Startup",
    headline: "Next-Gen Hospitality & Cafe Commerce Engine",
    description:
      "Techlifa Technologies architected and built Cafewala from the ground up—combining fluid 60fps micro-interactions, instant QR ordering, responsive mobile-first layouts, and rock-solid payment processing to give diners a magical ordering journey.",
    glowGradient: "from-violet-600/30 via-indigo-500/20 to-purple-600/30",
    capabilities: [
      "Interactive Visual Menu Experience",
      "Instant UPI & QR Contactless Flow",
      "Sub-second Load Times on 4G/5G",
      "Real-time Kitchen & Table Routing",
    ],
    techStack: [
      "Next.js 14",
      "React 19",
      "Tailwind CSS",
      "TypeScript",
      "Node.js",
      "Razorpay / UPI",
      "Vercel Edge",
    ],
    architectureDetails: [
      {
        title: "60 FPS Fluid Ordering Experience",
        desc: "Ultra-optimized client state with zero layout shifts, dynamic customization modifiers, and instant cart updates.",
      },
      {
        title: "QR Table Routing & Kitchen KDS",
        desc: "Scan-to-order logic that routes specific dish tickets straight to the bar and kitchen displays without staff delay.",
      },
      {
        title: "Frictionless UPI Deep-Linking",
        desc: "One-tap payment via PhonePe, Google Pay, and Paytm directly from the browser without downloading an app.",
      },
    ],
    impactStats: [
      {
        stat: "3.4x",
        label: "Faster Table Turnaround",
        desc: "Reduced ordering and billing delays during peak weekend rushes.",
      },
      {
        stat: "99.98%",
        label: "Order Execution Reliability",
        desc: "Rock-solid uptime across busy restaurant service windows.",
      },
      {
        stat: "+38%",
        label: "Dessert & Add-on Upsells",
        desc: "High-resolution visual modifier cards drove significantly larger basket sizes.",
      },
    ],
    metrics: [
      {
        value: "3.4x",
        label: "Faster Table Ordering",
        colorClass: "text-silver-violet",
      },
      {
        value: "99.98%",
        label: "Platform Reliability",
        colorClass: "text-emerald-400",
      },
    ],
    ctaTitle: "Cafewala - Startup Web Platform",
    whatsappMessage:
      "Hello Techlifa Technologies, I saw your work on Cafewala and want to build something similar.",
  },
];

export default function Portfolio({ onSelectProject }: PortfolioProps) {
  const [activeId, setActiveId] = useState<"chaloji" | "mits-sadhana" | "cafewala">("chaloji");
  const [activeDetailTab, setActiveDetailTab] = useState<"features" | "architecture" | "impact">("features");
  const activeProject = projects.find((p) => p.id === activeId) || projects[0];

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const showcaseContainerRef = useRef<HTMLDivElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  // Auto-play when active project changes
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.currentTime = 0;
      setCurrentTime(0);
      const playPromise = videoRef.current.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => setIsPlaying(true))
          .catch(() => {
            if (videoRef.current) {
              videoRef.current.muted = true;
              setIsMuted(true);
              videoRef.current.play().catch(() => { });
            }
          });
      }
    }
  }, [activeId]);

  // Keyboard shortcut listener (Space to pause/play, M to mute, F for fullscreen)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const activeEl = document.activeElement;
      if (activeEl && ["INPUT", "TEXTAREA", "SELECT"].includes(activeEl.tagName)) return;

      const workEl = document.getElementById("work");
      if (!workEl) return;
      const rect = workEl.getBoundingClientRect();
      const inView = rect.top < window.innerHeight && rect.bottom > 0;

      if (!inView) return;

      if (e.code === "Space") {
        e.preventDefault();
        togglePlay();
      } else if (e.key === "m" || e.key === "M") {
        toggleMute();
      } else if (e.key === "f" || e.key === "F") {
        toggleFullscreen();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isPlaying, isMuted]);

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
      setIsPlaying(false);
    } else {
      videoRef.current.play();
      setIsPlaying(true);
    }
    sounds.playClick();
  };

  const toggleMute = () => {
    if (!videoRef.current) return;
    videoRef.current.muted = !isMuted;
    setIsMuted(!isMuted);
    sounds.playClick();
  };

  const toggleFullscreen = () => {
    if (!videoRef.current) return;
    if (videoRef.current.requestFullscreen) {
      videoRef.current.requestFullscreen();
    }
    sounds.playClick();
  };

  const handleTimeUpdate = () => {
    if (videoRef.current) {
      setCurrentTime(videoRef.current.currentTime);
    }
  };

  const handleLoadedMetadata = () => {
    if (videoRef.current) {
      setDuration(videoRef.current.duration);
    }
  };

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!videoRef.current || !duration) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const percentage = Math.max(0, Math.min(1, clickX / rect.width));
    videoRef.current.currentTime = percentage * duration;
    setCurrentTime(percentage * duration);
    sounds.playClick();
  };

  const formatTime = (secs: number) => {
    if (isNaN(secs) || secs <= 0) return "00:00";
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${m < 10 ? "0" : ""}${m}:${s < 10 ? "0" : ""}${s}`;
  };

  const switchToProject = (id: "chaloji" | "mits-sadhana" | "cafewala") => {
    setActiveId(id);
    sounds.playClick();
    if (showcaseContainerRef.current) {
      showcaseContainerRef.current.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  const cleanDomain = activeProject.liveUrl
    ? activeProject.liveUrl.replace("https://", "").replace(/\/$/, "")
    : "";

  const progressPercent = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <section id="work" className="relative py-24 sm:py-32 border-t border-white/[0.08] overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[650px] sm:w-[920px] h-[420px] sm:h-[600px] bg-[#7C5CFF]/14 rounded-full blur-[180px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Editorial Left-Aligned Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-14 pb-8 border-b border-white/[0.08]">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.25em] text-[#00F0FF] mb-3.5">
              <span className="w-6 h-[1px] bg-[#00F0FF]" />
              <span>02 // SELECTED PRODUCTION WORKS</span>
            </div>

            <motion.h2
              key={activeProject.id + "-title"}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="font-display text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white uppercase leading-[1.02]"
            >
              Case Study:{" "}
              <span className="text-silver-violet">{activeProject.name}</span>
            </motion.h2>
          </div>

          <AnimatePresence mode="wait">
            <motion.p
              key={activeProject.id + "-sub"}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="text-xs sm:text-sm text-[#A4A6BA] leading-relaxed max-w-md"
            >
              {activeProject.subHeader}
            </motion.p>
          </AnimatePresence>
        </div>

        {/* Architectural Numbered Project Switcher Dock with Spring Sliding Pill */}
        <div className="flex items-center justify-between gap-3 mb-8 sm:mb-10 overflow-x-auto no-scrollbar pb-1">
          <div className="inline-flex items-center gap-1.5 sm:gap-2 p-1.5 rounded-2xl bg-[#080812]/90 border border-white/12 backdrop-blur-xl shadow-[0_15px_45px_rgba(0,0,0,0.65)] shrink-0">
            {projects.map((project, idx) => {
              const isActive = activeProject.id === project.id;
              return (
                <button
                  key={project.id}
                  onClick={() => switchToProject(project.id)}
                  onMouseEnter={() => sounds.playHover()}
                  className={`relative px-4 sm:px-6 py-2.5 sm:py-3 rounded-xl font-heading text-xs sm:text-sm font-semibold transition-colors duration-200 flex items-center gap-2.5 cursor-pointer whitespace-nowrap shrink-0 ${isActive ? "text-white" : "text-zinc-400 hover:text-white"
                    }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeProjectPill"
                      transition={{ type: "spring", stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#7C5CFF] to-[#5B3DF5] shadow-[0_0_25px_rgba(124,92,255,0.55)]"
                    />
                  )}
                  <span className="relative z-10 font-mono text-[10px] opacity-80">0{idx + 1}</span>
                  <span className="relative z-10 text-sm sm:text-base">{project.icon}</span>
                  <span className="relative z-10 tracking-wide font-semibold">{project.shortName}</span>
                  <span
                    className={`relative z-10 hidden sm:inline-block text-[9px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-full ${isActive
                        ? "bg-white/20 text-white border border-white/30"
                        : "bg-white/[0.05] text-zinc-400"
                      }`}
                  >
                    {project.pillBadge}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="hidden lg:flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                const idx = projects.findIndex((p) => p.id === activeId);
                const prev = projects[(idx - 1 + projects.length) % projects.length];
                switchToProject(prev.id);
              }}
              className="px-3 py-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.1] border border-white/10 text-xs font-mono text-zinc-300 hover:text-white transition-all cursor-pointer"
              title="Previous Project"
            >
              ← Prev
            </button>
            <button
              type="button"
              onClick={() => {
                const idx = projects.findIndex((p) => p.id === activeId);
                const next = projects[(idx + 1) % projects.length];
                switchToProject(next.id);
              }}
              className="px-3 py-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.1] border border-white/10 text-xs font-mono text-zinc-300 hover:text-white transition-all cursor-pointer"
              title="Next Project"
            >
              Next →
            </button>
          </div>
        </div>

        {/* Flagship Video Showcase Container with Apple-Style Scroll-to-Straighten 3D Depth */}
        <ScrollStraighten3D className="max-w-5xl mx-auto relative">
          <div ref={showcaseContainerRef} className="relative">
            {/* Dynamic Ambient Ambilight Glow behind card matching project accent */}
            <div
              className={`absolute -inset-4 sm:-inset-6 rounded-3xl bg-gradient-to-r ${activeProject.glowGradient} blur-3xl opacity-65 transition-all duration-700 pointer-events-none`}
            />

            <AnimatePresence mode="wait">
              <motion.div
                key={activeProject.id}
                initial={{ opacity: 0, y: 18, scale: 0.975 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -14, scale: 0.98 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="relative z-10"
              >
                <TiltCard maxTilt={3} glare={true} className="w-full relative z-10">
                  <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden bg-[#0A0A16] border border-[#7C5CFF]/45 shadow-[0_0_75px_rgba(124,92,255,0.35)] backdrop-blur-2xl">
                    {/* Traveling BorderBeam Laser */}
                    <BorderBeam size={280} duration={5.5} colorFrom="#00F0FF" colorTo="#7C5CFF" />

                    {/* Browser Window Chrome Top Bar */}
                    <div className="flex items-center justify-between px-3 sm:px-6 py-2 sm:py-3.5 bg-[#0D0D1C] border-b border-white/[0.08]">
                      {/* Traffic Light Dots & URL */}
                      <div className="flex items-center gap-1.5 sm:gap-2">
                        <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-red-500/80" />
                        <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-yellow-500/80" />
                        <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-green-500/80" />

                        {activeProject.liveUrl ? (
                          <a
                            href={activeProject.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => sounds.playClick()}
                            className="text-xs font-mono text-violet-300 hover:text-white transition-colors ml-2 hidden sm:inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md bg-white/[0.05] hover:bg-violet-600/30 border border-white/10 hover:border-violet-500/40 group"
                            title="Open Live Website"
                          >
                            <span>{activeProject.browserUrl}</span>
                            <ExternalLink className="w-3 h-3 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform text-[#8B6CFF]" />
                          </a>
                        ) : (
                          <span className="text-xs font-mono text-zinc-400 ml-2 hidden sm:inline">
                            {activeProject.browserUrl}
                          </span>
                        )}
                      </div>

                      {/* Status indicator */}
                      <div className="flex items-center gap-1.5 sm:gap-2">
                        <span className="relative flex h-2 w-2">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                        </span>
                        <span className="text-[10px] sm:text-[11px] font-mono text-emerald-400 font-semibold tracking-wider uppercase">
                          <span className="hidden xs:inline">LIVE </span>PRODUCTION
                        </span>

                        {activeProject.liveUrl && (
                          <a
                            href={activeProject.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => sounds.playClick()}
                            className="hidden md:inline-flex items-center gap-1 text-[10px] font-mono text-violet-200 hover:text-white px-2 py-0.5 rounded bg-violet-600/30 hover:bg-violet-600/50 border border-violet-400/40 transition-colors ml-1 shadow-[0_0_10px_rgba(108,76,245,0.4)]"
                          >
                            <span>VISIT LIVE</span>
                            <ExternalLink className="w-2.5 h-2.5" />
                          </a>
                        )}
                      </div>

                      {/* Video Playback Controls in Top Right */}
                      <div className="flex items-center gap-1 sm:gap-2">
                        <button
                          onClick={togglePlay}
                          className="p-1 sm:p-1.5 rounded-lg bg-white/[0.05] hover:bg-white/10 text-zinc-300 hover:text-white transition-colors cursor-pointer"
                          title={isPlaying ? "Pause Video" : "Play Video"}
                          aria-label="Toggle playback"
                        >
                          {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                        </button>

                        <button
                          onClick={toggleMute}
                          className="p-1 sm:p-1.5 rounded-lg bg-white/[0.05] hover:bg-white/10 text-zinc-300 hover:text-white transition-colors cursor-pointer"
                          title={isMuted ? "Unmute Audio" : "Mute Audio"}
                          aria-label="Toggle audio"
                        >
                          {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                        </button>

                        <button
                          onClick={toggleFullscreen}
                          className="p-1 sm:p-1.5 rounded-lg bg-white/[0.05] hover:bg-white/10 text-zinc-300 hover:text-white transition-colors cursor-pointer"
                          title="Fullscreen (F)"
                          aria-label="Fullscreen view"
                        >
                          <Maximize2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    {/* Video Player Display */}
                    <div className="relative aspect-[16/9] w-full bg-black overflow-hidden group">
                      <video
                        ref={videoRef}
                        key={activeProject.videoSrc}
                        src={activeProject.videoSrc}
                        autoPlay
                        loop
                        muted={isMuted}
                        playsInline
                        onTimeUpdate={handleTimeUpdate}
                        onLoadedMetadata={handleLoadedMetadata}
                        className="w-full h-full object-contain bg-black cursor-pointer"
                        onClick={togglePlay}
                      />

                      {/* Top Floating Animated Metric Telemetry Pills */}
                      <motion.div
                        initial={{ opacity: 0, x: -12 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.15 }}
                        className="absolute top-3 left-3 z-20 hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-black/70 border border-white/15 backdrop-blur-md pointer-events-none shadow-lg"
                      >
                        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                        <span className="text-[10px] font-mono font-bold text-white">
                          {activeProject.metrics[0]?.value} {activeProject.metrics[0]?.label}
                        </span>
                      </motion.div>

                      <motion.div
                        initial={{ opacity: 0, x: 12 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 }}
                        className="absolute top-3 right-3 z-20 hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-black/70 border border-[#00F0FF]/30 backdrop-blur-md pointer-events-none shadow-lg"
                      >
                        <Zap className="w-3 h-3 text-[#00F0FF]" />
                        <span className="text-[10px] font-mono font-bold text-[#00F0FF]">
                          {activeProject.metrics[1]?.value}
                        </span>
                      </motion.div>

                      {/* Overlay Floating Play Button when paused */}
                      {!isPlaying && (
                        <div
                          onClick={togglePlay}
                          className="absolute inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center cursor-pointer transition-all"
                        >
                          <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-violet-600/90 text-white flex items-center justify-center shadow-[0_0_30px_rgba(108,76,245,0.8)] hover:scale-110 transition-transform">
                            <Play className="w-7 h-7 sm:w-8 sm:h-8 ml-1" />
                          </div>
                        </div>
                      )}

                      {/* Video Scrubber & Time Bar */}
                      <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-2.5 sm:p-3 opacity-90 group-hover:opacity-100 transition-opacity">
                        <div
                          onClick={handleSeek}
                          className="w-full h-1.5 sm:h-2 bg-white/20 hover:h-2.5 rounded-full cursor-pointer relative overflow-hidden transition-all"
                          title="Click to seek"
                        >
                          <div
                            className="h-full bg-gradient-to-r from-[#8B6CFF] to-cyan-400 rounded-full relative"
                            style={{ width: `${progressPercent}%` }}
                          >
                            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2.5 h-2.5 bg-white rounded-full shadow-[0_0_10px_#8B6CFF]" />
                          </div>
                        </div>

                        <div className="flex items-center justify-between text-[10px] sm:text-[11px] font-mono text-zinc-300 pt-1.5 px-0.5">
                          <span className="flex items-center gap-1.5">
                            <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                            <span>{formatTime(currentTime)} / {formatTime(duration)}</span>
                          </span>
                          <span className="text-zinc-400 hidden sm:inline">
                            ⌨️ Space: Pause • M: Mute • F: Fullscreen
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Case Study Meta Breakdown */}
                    <div className="p-5 sm:p-8 lg:p-10 bg-[#0B0B18] border-t border-white/[0.08]">
                      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
                        {/* Left Column: Product Info & Deliverables */}
                        <div className="lg:col-span-7 space-y-4">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="px-2.5 sm:px-3 py-1 rounded-full text-[9px] sm:text-[10px] font-mono uppercase tracking-wider font-semibold bg-violet-500/20 text-[#8B6CFF] border border-violet-500/30">
                              {activeProject.clientBadge}
                            </span>
                            <span className="px-2.5 sm:px-3 py-1 rounded-full text-[9px] sm:text-[10px] font-mono uppercase tracking-wider font-semibold bg-emerald-950/60 text-emerald-400 border border-emerald-500/30">
                              {activeProject.statusBadge}
                            </span>
                            {activeProject.liveUrl && (
                              <a
                                href={activeProject.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="px-2.5 sm:px-3 py-1 rounded-full text-[9px] sm:text-[10px] font-mono uppercase tracking-wider font-semibold bg-violet-600/30 text-violet-200 border border-violet-400/40 hover:bg-violet-600/50 transition-colors inline-flex items-center gap-1"
                              >
                                <span>{cleanDomain}</span>
                                <ExternalLink className="w-2.5 h-2.5" />
                              </a>
                            )}
                          </div>

                          <h3 className="font-heading text-xl sm:text-2xl md:text-3xl font-bold text-white">
                            {activeProject.headline}
                          </h3>

                          <p className="text-xs sm:text-sm text-[#A1A1B5] leading-relaxed">
                            {activeProject.description}
                          </p>

                          {/* Interactive Sub-Tabs for Case Study Exploration */}
                          <div className="pt-2 border-t border-white/[0.08]">
                            <div className="flex items-center gap-1.5 sm:gap-2 mb-3.5 overflow-x-auto pb-1">
                              {[
                                { id: "features" as const, label: "Core Features", icon: Zap, iconColor: "text-[#00F0FF]" },
                                { id: "architecture" as const, label: "Tech Architecture", icon: Cpu, iconColor: "text-[#A28BFF]" },
                                { id: "impact" as const, label: "Client ROI & Impact", icon: TrendingUp, iconColor: "text-emerald-400" },
                              ].map((tab) => {
                                const isTabActive = activeDetailTab === tab.id;
                                const Icon = tab.icon;
                                return (
                                  <button
                                    key={tab.id}
                                    onClick={() => {
                                      setActiveDetailTab(tab.id);
                                      sounds.playClick();
                                    }}
                                    className={`relative px-3.5 py-1.5 rounded-lg text-xs font-heading font-semibold transition-colors flex items-center gap-1.5 cursor-pointer whitespace-nowrap ${isTabActive ? "text-white" : "bg-white/[0.04] text-zinc-400 hover:text-white"
                                      }`}
                                  >
                                    {isTabActive && (
                                      <motion.div
                                        layoutId="activeDetailTabPill"
                                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                                        className="absolute inset-0 rounded-lg bg-[#7C5CFF] shadow-[0_0_18px_rgba(124,92,255,0.45)]"
                                      />
                                    )}
                                    <Icon className={`relative z-10 w-3.5 h-3.5 ${isTabActive ? "text-white" : tab.iconColor}`} />
                                    <span className="relative z-10">{tab.label}</span>
                                  </button>
                                );
                              })}
                            </div>

                            <AnimatePresence mode="wait">
                              {/* Tab 1: Core Capabilities */}
                              {activeDetailTab === "features" && (
                                <motion.div
                                  key="tab-features"
                                  initial={{ opacity: 0, y: 8 }}
                                  animate={{ opacity: 1, y: 0 }}
                                  exit={{ opacity: 0, y: -6 }}
                                  transition={{ duration: 0.2 }}
                                  className="grid grid-cols-1 sm:grid-cols-2 gap-2"
                                >
                                  {activeProject.capabilities.map((cap, i) => (
                                    <motion.div
                                      key={i}
                                      initial={{ opacity: 0, x: -8 }}
                                      animate={{ opacity: 1, x: 0 }}
                                      transition={{ delay: i * 0.05 }}
                                      className="flex items-center gap-2 text-xs text-zinc-300"
                                    >
                                      <CheckCircle2 className="w-3.5 h-3.5 text-[#00F0FF] shrink-0" />
                                      <span>{cap}</span>
                                    </motion.div>
                                  ))}
                                </motion.div>
                              )}

                              {/* Tab 2: Architecture Details */}
                              {activeDetailTab === "architecture" && (
                                <motion.div
                                  key="tab-arch"
                                  initial={{ opacity: 0, y: 8 }}
                                  animate={{ opacity: 1, y: 0 }}
                                  exit={{ opacity: 0, y: -6 }}
                                  transition={{ duration: 0.2 }}
                                  className="space-y-2.5"
                                >
                                  {activeProject.architectureDetails.map((item, i) => (
                                    <motion.div
                                      key={i}
                                      initial={{ opacity: 0, x: -8 }}
                                      animate={{ opacity: 1, x: 0 }}
                                      transition={{ delay: i * 0.06 }}
                                      className="p-2.5 rounded-xl bg-white/[0.025] border border-white/[0.07] text-xs"
                                    >
                                      <div className="font-semibold text-white font-heading mb-0.5">
                                        {item.title}
                                      </div>
                                      <div className="text-zinc-400 leading-relaxed text-[11px]">
                                        {item.desc}
                                      </div>
                                    </motion.div>
                                  ))}
                                </motion.div>
                              )}

                              {/* Tab 3: Impact Stats */}
                              {activeDetailTab === "impact" && (
                                <motion.div
                                  key="tab-impact"
                                  initial={{ opacity: 0, y: 8 }}
                                  animate={{ opacity: 1, y: 0 }}
                                  exit={{ opacity: 0, y: -6 }}
                                  transition={{ duration: 0.2 }}
                                  className="grid grid-cols-1 sm:grid-cols-3 gap-2"
                                >
                                  {activeProject.impactStats.map((item, i) => (
                                    <motion.div
                                      key={i}
                                      initial={{ opacity: 0, scale: 0.94 }}
                                      animate={{ opacity: 1, scale: 1 }}
                                      transition={{ delay: i * 0.06 }}
                                      className="p-2.5 rounded-xl bg-white/[0.025] border border-white/[0.07] text-center"
                                    >
                                      <div className="font-heading font-bold text-lg text-silver-violet mb-0.5">
                                        {item.stat}
                                      </div>
                                      <div className="text-[11px] font-semibold text-white mb-0.5">
                                        {item.label}
                                      </div>
                                      <div className="text-[10px] text-zinc-400 leading-tight">
                                        {item.desc}
                                      </div>
                                    </motion.div>
                                  ))}
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>

                          {/* App Links (for projects with Android / iOS mobile apps like ChaloJi) */}
                          {activeProject.appLinks && activeProject.appLinks.length > 0 && (
                            <div className="pt-2">
                              <div className="text-[10px] font-mono uppercase tracking-wider text-zinc-400 mb-1.5 flex items-center gap-1.5">
                                <Smartphone className="w-3 h-3 text-emerald-400" />
                                <span>Google Play Store Mobile Ecosystem</span>
                              </div>
                              <div className="flex flex-wrap gap-2">
                                {activeProject.appLinks.map((app, idx) => (
                                  <a
                                    key={idx}
                                    href={app.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    onClick={() => sounds.playClick()}
                                    className="px-3 py-1.5 rounded-lg bg-emerald-950/40 hover:bg-emerald-900/50 border border-emerald-500/40 text-emerald-300 text-xs font-semibold flex items-center gap-1.5 transition-colors group cursor-pointer"
                                  >
                                    <span>{app.label}</span>
                                    <span className="text-[9px] px-1.5 py-0.2 rounded bg-emerald-500/20 text-emerald-300 font-mono">
                                      {app.badge}
                                    </span>
                                    <ExternalLink className="w-3 h-3 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                                  </a>
                                ))}
                              </div>
                            </div>
                          )}

                          {/* Tech Badges */}
                          <div className="pt-2">
                            <div className="text-[10px] font-mono uppercase tracking-wider text-zinc-400 mb-1.5">
                              Technology Stack
                            </div>
                            <div className="flex flex-wrap gap-1.5 sm:gap-2">
                              {activeProject.techStack.map((tech, i) => (
                                <span
                                  key={i}
                                  className="text-[10px] sm:text-[11px] font-mono px-2.5 sm:px-3 py-1 rounded-lg bg-white/[0.04] text-zinc-300 border border-white/[0.08]"
                                >
                                  {tech}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>

                        {/* Right Column: Key Stats & CTA */}
                        <div className="lg:col-span-5 flex flex-col justify-between space-y-4 sm:space-y-5 lg:border-l lg:border-white/[0.08] lg:pl-8 pt-2 lg:pt-0">
                          {/* Metrics Box */}
                          <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
                            {activeProject.metrics.map((metric, i) => (
                              <div
                                key={i}
                                className="p-3.5 sm:p-4 rounded-xl sm:rounded-2xl bg-white/[0.02] border border-white/[0.06] text-center"
                              >
                                <div
                                  className={`font-heading text-xl sm:text-2xl lg:text-3xl font-bold mb-0.5 sm:mb-1 ${metric.colorClass}`}
                                >
                                  {metric.value}
                                </div>
                                <div className="text-[10px] sm:text-[11px] text-zinc-400 font-mono">
                                  {metric.label}
                                </div>
                              </div>
                            ))}
                          </div>

                          {/* Action Block */}
                          <div className="space-y-2.5 sm:space-y-3">
                            {activeProject.liveUrl && (
                              <MagneticButton strength={0.2} className="w-full">
                                <a
                                  href={activeProject.liveUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  onClick={() => sounds.playClick()}
                                  className="w-full violet-glow-btn btn-shimmer py-3.5 sm:py-4 rounded-xl font-heading text-xs uppercase tracking-wider font-semibold text-white flex items-center justify-center gap-2 cursor-pointer text-center block shadow-[0_0_25px_rgba(108,76,245,0.4)]"
                                >
                                  <ExternalLink className="w-4 h-4" />
                                  <span>Visit Live Website ({cleanDomain})</span>
                                  <ArrowRight className="w-4 h-4" />
                                </a>
                              </MagneticButton>
                            )}

                            <MagneticButton strength={0.15} className="w-full">
                              <button
                                onClick={() => {
                                  sounds.playClick();
                                  onSelectProject(activeProject.ctaTitle);
                                }}
                                className={`w-full py-3.5 sm:py-4 rounded-xl font-heading text-xs uppercase tracking-wider font-semibold flex items-center justify-center gap-2 cursor-pointer transition-all ${activeProject.liveUrl
                                    ? "bg-white/[0.06] hover:bg-white/[0.1] border border-white/10 hover:border-violet-500/50 text-white"
                                    : "violet-glow-btn btn-shimmer text-white shadow-[0_0_25px_rgba(108,76,245,0.4)]"
                                  }`}
                              >
                                <Sparkles className="w-4 h-4" />
                                <span>Build Your Platform With Techlifa</span>
                                <ArrowRight className="w-4 h-4" />
                              </button>
                            </MagneticButton>

                            <a
                              href={`https://wa.me/919580849709?text=${encodeURIComponent(
                                activeProject.whatsappMessage
                              )}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={() => sounds.playClick()}
                              className="w-full py-3 rounded-xl bg-white/[0.03] hover:bg-white/[0.08] border border-white/10 hover:border-violet-500/40 text-[11px] sm:text-xs font-heading font-semibold uppercase tracking-wider text-zinc-300 hover:text-white transition-all text-center block"
                            >
                              Discuss on WhatsApp →
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </TiltCard>
              </motion.div>
            </AnimatePresence>
          </div>
        </ScrollStraighten3D>

        {/* All 3 Flagship Projects Live Preview 3D Bento Gallery */}
        <div className="mt-16 sm:mt-24 max-w-6xl mx-auto">
          <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-3 mb-7 sm:mb-9">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#00F0FF] mb-1">
                <Layers className="w-3.5 h-3.5" />
                <span>LIVE MOTION GALLERY // ALL CLIENT BUILDS</span>
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-white uppercase">
                Explore Every Build Live
              </h3>
            </div>
            <p className="text-xs text-zinc-400 font-mono max-w-xs">
              Click any live animated project card to launch its full 3D cinema case study above.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
            {projects.map((project, idx) => {
              const isCurrent = activeProject.id === project.id;
              return (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.45, delay: idx * 0.1 }}
                  className="h-full"
                >
                  <TiltCard maxTilt={6} glare={true} className="h-full">
                    <div
                      onClick={() => switchToProject(project.id)}
                      onMouseEnter={() => sounds.playHover()}
                      className={`group relative rounded-3xl overflow-hidden transition-all duration-300 cursor-pointer flex flex-col justify-between h-full backdrop-blur-xl ${isCurrent
                          ? "bg-[#0D0D20]/95 border-2 border-[#7C5CFF] shadow-[0_0_40px_rgba(124,92,255,0.4)]"
                          : "bg-[#080814]/85 hover:bg-[#0D0D20]/95 border border-white/[0.09] hover:border-[#00F0FF]/50"
                        }`}
                    >
                      {isCurrent && (
                        <BorderBeam size={180} duration={4.5} colorFrom="#00F0FF" colorTo="#7C5CFF" />
                      )}

                      <div>
                        {/* Live Auto-Playing Muted Preview Video Window */}
                        <div className="relative aspect-[16/9] w-full bg-black overflow-hidden border-b border-white/[0.08]">
                          <video
                            src={project.videoSrc}
                            autoPlay
                            loop
                            muted
                            playsInline
                            preload="metadata"
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-90 group-hover:opacity-100"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-[#080814] via-transparent to-black/35 pointer-events-none" />

                          {/* Top Left Index Pill */}
                          <span className="absolute top-3 left-3 text-[10px] font-mono font-bold px-2.5 py-1 rounded-full bg-black/70 border border-white/15 text-white backdrop-blur-md">
                            0{idx + 1} // {project.shortName}
                          </span>

                          {/* Top Right Live Dot */}
                          <span className="absolute top-3 right-3 text-[9px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-full bg-emerald-950/80 text-emerald-400 border border-emerald-500/40 flex items-center gap-1 backdrop-blur-md">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                            <span>LIVE</span>
                          </span>
                        </div>

                        {/* Card Body */}
                        <div className="p-5 sm:p-6">
                          <div className="flex items-center justify-between gap-2 mb-3">
                            <h4 className="font-display text-lg font-bold text-white group-hover:text-silver-violet transition-colors">
                              {project.icon} {project.name}
                            </h4>
                            <span className="text-xs font-mono font-bold text-[#00F0FF]">
                              {project.metrics[0]?.value}
                            </span>
                          </div>

                          <p className="text-xs text-[#A4A6BA] leading-relaxed mb-4 line-clamp-3">
                            {project.subHeader}
                          </p>

                          {/* Tech Tags preview */}
                          <div className="flex flex-wrap gap-1.5">
                            {project.techStack.slice(0, 3).map((tech, i) => (
                              <span
                                key={i}
                                className="text-[9px] font-mono px-2 py-0.5 rounded-md bg-white/[0.04] text-zinc-300 border border-white/[0.08]"
                              >
                                {tech}
                              </span>
                            ))}
                            {project.techStack.length > 3 && (
                              <span className="text-[9px] font-mono px-1.5 py-0.5 rounded-md bg-white/[0.03] text-zinc-500">
                                +{project.techStack.length - 3}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Card Bottom CTA */}
                      <div className="px-5 sm:px-6 pb-5 pt-3 border-t border-white/[0.07] flex items-center justify-between text-xs">
                        <span
                          className={`font-heading font-semibold flex items-center gap-1.5 ${isCurrent ? "text-[#00F0FF]" : "text-zinc-300 group-hover:text-white"
                            }`}
                        >
                          <Play className="w-3 h-3 fill-current" />
                          <span>{isCurrent ? "Playing in Cinema" : "Launch Case Study"}</span>
                        </span>

                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => {
                              e.stopPropagation();
                              sounds.playClick();
                            }}
                            className="text-[11px] font-mono text-zinc-300 hover:text-[#00F0FF] flex items-center gap-1 hover:underline cursor-pointer"
                          >
                            <span>Live Site</span>
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        )}
                      </div>
                    </div>
                  </TiltCard>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
