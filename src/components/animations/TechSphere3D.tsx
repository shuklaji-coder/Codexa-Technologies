"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { motion, AnimatePresence } from "framer-motion";
import { techMarquee } from "@/data/agencyData";
import { Cpu, Rocket, Sparkles, Terminal } from "lucide-react";
import { sounds } from "@/utils/soundEffects";

interface TechDetail {
  role: string;
  metric: string;
  projects: string[];
  accent: string;
}

const TECH_DETAILS: Record<string, TechDetail> = {
  "Next.js 14": {
    role: "App Router SSR, Edge Caching & SEO Flagships",
    metric: "Sub-450ms TTFB",
    projects: ["ChaloJi Web", "Cafewala", "Techlifa Studio"],
    accent: "#FFFFFF",
  },
  "React 19": {
    role: "60 FPS Interactive State & Concurrent UI Systems",
    metric: "Zero Layout Shift",
    projects: ["MITS Sadhana", "ChaloJi", "Cafewala"],
    accent: "#00F0FF",
  },
  "Three.js 3D": {
    role: "Custom GLSL Shaders, WebGL Worlds & 3D Studios",
    metric: "60.0 FPS Locked",
    projects: ["Techlifa 3D Atelier", "Interactive Hero Worlds"],
    accent: "#A28BFF",
  },
  Flutter: {
    role: "Cross-Platform iOS & Android Native Compiled Apps",
    metric: "Single Codebase",
    projects: ["LogixFleet IoT", "Client Mobile MVPs"],
    accent: "#38BDF8",
  },
  "Node.js": {
    role: "High-Throughput REST APIs, Sockets & Dispatch Engines",
    metric: "10k+ Req/Min",
    projects: ["ChaloJi Dispatch", "MITS Sadhana API"],
    accent: "#10B981",
  },
  TypeScript: {
    role: "Strict End-to-End Type Safety Across Client & Server",
    metric: "99.9% Crash-Free",
    projects: ["All Production Builds"],
    accent: "#60A5FA",
  },
  "Tailwind CSS": {
    role: "Design-Token Glassmorphism & Responsive Precision",
    metric: "Zero Runtime CSS",
    projects: ["Techlifa Design System", "Cafewala"],
    accent: "#00F0FF",
  },
  MongoDB: {
    role: "Geo-Spatial Indexing & Flexible Document Stores",
    metric: "<12ms Queries",
    projects: ["ChaloJi Live GPS", "MITS Sadhana"],
    accent: "#34D399",
  },
  "Java 21": {
    role: "Enterprise Microservices & Mission-Critical Backends",
    metric: "Virtual Threads",
    projects: ["Enterprise Client Portals"],
    accent: "#F59E0B",
  },
  "Spring Boot": {
    role: "Production-Hardened APIs, Auth & Security Pipelines",
    metric: "Bank-Grade Auth",
    projects: ["Enterprise SaaS Backends"],
    accent: "#22C55E",
  },
  "Express.js": {
    role: "Lightweight Middleware & Real-Time Webhook Gateways",
    metric: "Razorpay / UPI",
    projects: ["MITS Sadhana", "ChaloJi Payouts"],
    accent: "#E2E8F0",
  },
  "AWS Cloud": {
    role: "Auto-Scaling EC2, S3 CDN & Zero-Downtime Infrastructure",
    metric: "99.99% Uptime",
    projects: ["ChaloJi Mobility", "SaaS Deployments"],
    accent: "#FBBF24",
  },
  PostgreSQL: {
    role: "ACID Relational Transactions & Financial Ledgers",
    metric: "100% Integrity",
    projects: ["Payment Ledgers", "SaaS Billing"],
    accent: "#60A5FA",
  },
  Redis: {
    role: "Sub-Millisecond Geo-Caching & Live Driver Radar State",
    metric: "<2ms Lookup",
    projects: ["Real-Time Tracking Systems"],
    accent: "#F43F5E",
  },
  Docker: {
    role: "Deterministic Container Builds & CI/CD Pipelines",
    metric: "Zero Drift",
    projects: ["Cloud Production Clusters"],
    accent: "#38BDF8",
  },
  Vercel: {
    role: "Global Edge Network & Instant Preview Deployments",
    metric: "Global Edge CDN",
    projects: ["Next.js Client Flagships"],
    accent: "#FFFFFF",
  },
  "Hibernate / JPA": {
    role: "ORM Mapping & Optimized Enterprise Query Caching",
    metric: "Pooled Data",
    projects: ["Java Enterprise Backends"],
    accent: "#A78BFA",
  },
  MySQL: {
    role: "High-Reliability Relational Storage & E-Commerce Catalogs",
    metric: "Battle Tested",
    projects: ["Client E-Commerce Stores"],
    accent: "#38BDF8",
  },
};

interface SpherePoint {
  name: string;
  category: string;
  bx: number;
  by: number;
  bz: number;
}

/**
 * Interactive 3D Fibonacci Tag Sphere with Three.js orbital wireframe backdrop
 * and click-to-inspect architecture panel.
 */
export default function TechSphere3D() {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const bgCanvasRef = useRef<HTMLDivElement | null>(null);
  const pillRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const [selectedTech, setSelectedTech] = useState(techMarquee[0]);
  const [isHovering, setIsHovering] = useState(false);

  const rotRef = useRef({ vx: 0.004, vy: 0.007, ax: 0.25, ay: 0.4 });
  const selectedNameRef = useRef(techMarquee[0].name);

  // Build Fibonacci unit sphere coordinates once
  const pointsRef = useRef<SpherePoint[]>(
    techMarquee.map((item, i) => {
      const n = techMarquee.length;
      const phi = Math.acos(1 - (2 * (i + 0.5)) / n);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      return {
        name: item.name,
        category: item.category,
        bx: Math.cos(theta) * Math.sin(phi),
        by: Math.sin(theta) * Math.sin(phi),
        bz: Math.cos(phi),
      };
    })
  );

  // Optional Three.js subtle orbital wireframe meridian core inside the sphere
  useEffect(() => {
    const mount = bgCanvasRef.current;
    if (!mount) return;

    const w = mount.clientWidth || 360;
    const h = mount.clientHeight || 360;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, w / h, 0.1, 50);
    camera.position.z = 4.6;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      return;
    }
    renderer.setSize(w, h);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    mount.appendChild(renderer.domElement);

    const cageGeo = new THREE.IcosahedronGeometry(1.18, 1);
    const cageEdges = new THREE.EdgesGeometry(cageGeo);
    const cageMat = new THREE.LineBasicMaterial({
      color: 0x7c5cff,
      transparent: true,
      opacity: 0.2,
    });
    const cage = new THREE.LineSegments(cageEdges, cageMat);
    scene.add(cage);

    const ringGeo = new THREE.TorusGeometry(1.48, 0.008, 12, 96);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x00f0ff,
      transparent: true,
      opacity: 0.28,
    });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.x = Math.PI / 2.6;
    scene.add(ring);

    const handleResize = () => {
      if (!mount) return;
      const nw = mount.clientWidth || 360;
      const nh = mount.clientHeight || 360;
      camera.aspect = nw / nh;
      camera.updateProjectionMatrix();
      renderer.setSize(nw, nh);
    };
    window.addEventListener("resize", handleResize);

    let frameId = 0;
    const animateBg = () => {
      frameId = requestAnimationFrame(animateBg);
      cage.rotation.y = rotRef.current.ay;
      cage.rotation.x = rotRef.current.ax;
      ring.rotation.z += 0.004;
      renderer.render(scene, camera);
    };
    animateBg();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("resize", handleResize);
      cageGeo.dispose();
      cageEdges.dispose();
      cageMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === mount) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, []);

  // 60 FPS 3D Tag Projection Loop
  useEffect(() => {
    let frameId = 0;

    const projectLoop = () => {
      frameId = requestAnimationFrame(projectLoop);
      const container = stageRef.current;
      if (!container) return;

      const r = Math.min(container.clientWidth, container.clientHeight) * 0.37;

      rotRef.current.ay += rotRef.current.vy;
      rotRef.current.ax += rotRef.current.vx;

      // Damping back toward gentle cruise velocity when cursor leaves
      rotRef.current.vy += (0.0055 - rotRef.current.vy) * 0.025;
      rotRef.current.vx += (0.0022 - rotRef.current.vx) * 0.025;

      const cosY = Math.cos(rotRef.current.ay);
      const sinY = Math.sin(rotRef.current.ay);
      const cosX = Math.cos(rotRef.current.ax);
      const sinX = Math.sin(rotRef.current.ax);

      const pts = pointsRef.current;
      for (let i = 0; i < pts.length; i++) {
        const el = pillRefs.current[i];
        if (!el) continue;

        const p = pts[i];
        // Rotate around Y
        const x1 = p.bx * cosY - p.bz * sinY;
        const z1 = p.bz * cosY + p.bx * sinY;
        // Rotate around X
        const y2 = p.by * cosX - z1 * sinX;
        const z2 = z1 * cosX + p.by * sinX;

        const depthFactor = (z2 + 1) / 2; // 0 (back) -> 1 (front)
        const scale = 0.68 + depthFactor * 0.44;
        const opacity = 0.28 + depthFactor * 0.72;
        const isSelected = p.name === selectedNameRef.current;

        const tx = x1 * r;
        const ty = y2 * r;

        el.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(
          1
        )}px, 0) translate(-50%, -50%) scale(${isSelected ? (scale * 1.12).toFixed(3) : scale.toFixed(3)})`;
        el.style.opacity = isSelected ? "1" : opacity.toFixed(2);
        el.style.zIndex = String(Math.round(depthFactor * 40) + (isSelected ? 50 : 10));
      }
    };

    projectLoop();
    return () => cancelAnimationFrame(frameId);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    rotRef.current.vy = nx * 0.042;
    rotRef.current.vx = -ny * 0.036;
  };

  const handleSelectTech = (item: { name: string; category: string }) => {
    try {
      sounds.playClick();
    } catch {}
    selectedNameRef.current = item.name;
    setSelectedTech({ ...item, icon: "" });
  };

  const detail = TECH_DETAILS[selectedTech.name] || {
    role: "Production Cloud & Full-Stack Engineering Module",
    metric: "60 FPS Ready",
    projects: ["Techlifa Client Platforms"],
    accent: "#00F0FF",
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
      {/* Left: Interactive 3D Rotating Tech Sphere (7 Cols) */}
      <div className="lg:col-span-7">
        <div
          ref={stageRef}
          onMouseMove={handleMouseMove}
          onMouseEnter={() => setIsHovering(true)}
          onMouseLeave={() => setIsHovering(false)}
          className="relative w-full h-[360px] sm:h-[430px] rounded-3xl bg-[#070712]/75 border border-white/[0.09] overflow-hidden flex items-center justify-center select-none cursor-crosshair shadow-[0_25px_70px_rgba(0,0,0,0.65)]"
        >
          {/* Ambient Core Radial Glow */}
          <div className="absolute w-64 h-64 rounded-full bg-[radial-gradient(circle,rgba(124,92,255,0.22)_0%,rgba(0,240,255,0.08)_50%,transparent_75%)] blur-2xl pointer-events-none" />

          {/* Three.js Wireframe Core Backdrop */}
          <div ref={bgCanvasRef} className="absolute inset-0 pointer-events-none" />

          {/* Top Left Instruction Pill */}
          <div className="absolute top-4 left-4 z-50 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black/70 border border-white/15 backdrop-blur-md text-[10px] font-mono uppercase tracking-wider text-zinc-300 pointer-events-none">
            <span
              className={`w-1.5 h-1.5 rounded-full ${
                isHovering ? "bg-[#00F0FF] animate-ping" : "bg-[#7C5CFF] animate-pulse"
              }`}
            />
            <span>Move Mouse to Spin • Click Any Node</span>
          </div>

          {/* 3D Projected Tech Pills */}
          <div className="relative w-0 h-0 z-20">
            {techMarquee.map((tech, idx) => {
              const isSelected = selectedTech.name === tech.name;
              return (
                <button
                  key={tech.name}
                  ref={(el) => {
                    pillRefs.current[idx] = el;
                  }}
                  type="button"
                  onClick={() => handleSelectTech(tech)}
                  onMouseEnter={() => sounds.playHover()}
                  className={`absolute top-0 left-0 px-3 sm:px-3.5 py-1.5 rounded-full font-mono text-[10.5px] sm:text-xs font-semibold whitespace-nowrap transition-[background-color,border-color,box-shadow] duration-200 cursor-pointer border backdrop-blur-md ${
                    isSelected
                      ? "bg-[#00F0FF] text-black border-white shadow-[0_0_25px_rgba(0,240,255,0.85)] font-bold"
                      : "bg-[#0E0E1E]/85 text-zinc-100 border-white/15 hover:border-[#00F0FF]/70 hover:text-[#00F0FF] shadow-lg"
                  }`}
                >
                  {tech.name}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Right: Clicked Node Architecture Inspector Card (5 Cols) */}
      <div className="lg:col-span-5">
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedTech.name}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.22 }}
            className="glass-card rounded-3xl p-6 sm:p-8 space-y-5 relative overflow-hidden"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2 text-[10px] font-mono uppercase tracking-widest px-3 py-1 rounded-full bg-[#7C5CFF]/15 border border-[#7C5CFF]/35 text-[#A28BFF]">
                <Cpu className="w-3.5 h-3.5 text-[#00F0FF]" />
                <span>{selectedTech.category}</span>
              </span>

              <span className="text-[11px] font-mono font-bold text-[#00F0FF] px-2.5 py-1 rounded-lg bg-[#00F0FF]/10 border border-[#00F0FF]/25">
                {detail.metric}
              </span>
            </div>

            <div>
              <div className="text-[10px] font-mono uppercase tracking-widest text-zinc-500 mb-1">
                SELECTED STACK NODE
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
                {selectedTech.name}
              </h3>
              <p className="text-xs sm:text-sm text-[#A4A6BA] leading-relaxed mt-2">
                {detail.role}
              </p>
            </div>

            <div className="pt-4 border-t border-white/[0.08] space-y-2.5">
              <div className="text-[10px] font-mono uppercase tracking-widest text-zinc-400 flex items-center gap-1.5">
                <Rocket className="w-3.5 h-3.5 text-emerald-400" />
                <span>Deployed In Production</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {detail.projects.map((proj, i) => (
                  <span
                    key={i}
                    className="text-xs font-mono px-3 py-1.5 rounded-xl bg-white/[0.04] border border-white/10 text-zinc-200"
                  >
                    ✓ {proj}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-3 border-t border-white/[0.08] flex items-center justify-between text-[11px] font-mono text-zinc-400">
              <span className="flex items-center gap-1.5">
                <Terminal className="w-3.5 h-3.5 text-[#7C5CFF]" />
                <span>Click any node on the 3D globe</span>
              </span>
              <Sparkles className="w-3.5 h-3.5 text-[#00F0FF]" />
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
