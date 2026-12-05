"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { sounds } from "@/utils/soundEffects";
import { Cpu, Layers, Sparkles, Terminal, Zap } from "lucide-react";

const SHADER_PRESETS = [
  {
    name: "AURORA PULSE",
    code: "GLSL // 01",
    colorA: "#0D0826",
    colorB: "#7C5CFF",
    colorC: "#00F0FF",
    accentText: "text-[#00F0FF]",
    glowCss: "rgba(124, 92, 255, 0.35)",
  },
  {
    name: "CYBER MATRIX",
    code: "GLSL // 02",
    colorA: "#031D1A",
    colorB: "#10B981",
    colorC: "#38BDF8",
    accentText: "text-emerald-400",
    glowCss: "rgba(16, 185, 129, 0.32)",
  },
  {
    name: "SOLAR CHROME",
    code: "GLSL // 03",
    colorA: "#240B1A",
    colorB: "#F59E0B",
    colorC: "#EC4899",
    accentText: "text-amber-300",
    glowCss: "rgba(245, 158, 11, 0.32)",
  },
];

const VERTEX_SHADER = `
  uniform float uTime;
  uniform float uAmp;
  uniform vec2 uMouse;

  varying vec3 vNormal;
  varying vec3 vViewPosition;
  varying float vDisplacement;

  // Smooth procedural 3D organic wave displacement
  float organicNoise(vec3 p, float t) {
    float n = sin(p.x * 2.3 + t * 1.4) * cos(p.y * 2.1 - t * 1.1) * sin(p.z * 2.4 + t * 0.9);
    n += 0.5 * sin(p.x * 4.5 - t * 2.0 + p.z * 3.1) * cos(p.y * 3.8 + t * 1.6);
    n += 0.25 * cos(p.y * 6.2 + p.x * 5.0 - t * 2.5);
    return n;
  }

  void main() {
    vec3 pos = position;
    float d = organicNoise(normalize(pos), uTime);

    // Interactive mouse ripple pull
    float mouseInfluence = (pos.x * uMouse.x + pos.y * uMouse.y) * 0.14;
    float disp = d * uAmp + mouseInfluence;

    vec3 displaced = pos + normal * disp;

    vec4 mvPosition = modelViewMatrix * vec4(displaced, 1.0);
    vViewPosition = -mvPosition.xyz;
    vNormal = normalize(normalMatrix * normal);
    vDisplacement = disp;

    gl_Position = projectionMatrix * mvPosition;
  }
`;

const FRAGMENT_SHADER = `
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  uniform vec3 uColorC;
  uniform float uTime;

  varying vec3 vNormal;
  varying vec3 vViewPosition;
  varying float vDisplacement;

  void main() {
    vec3 normal = normalize(vNormal);
    vec3 viewDir = normalize(vViewPosition);

    // Fresnel rim lighting for luxury glass/plasma silhouette
    float fresnel = pow(1.0 - max(dot(normal, viewDir), 0.0), 2.6);

    // Directional studio highlights
    vec3 lightDir1 = normalize(vec3(1.0, 1.2, 1.5));
    vec3 lightDir2 = normalize(vec3(-1.2, -0.8, 1.0));

    float diff1 = max(dot(normal, lightDir1), 0.0);
    float diff2 = max(dot(normal, lightDir2), 0.0);

    vec3 halfVec = normalize(lightDir1 + viewDir);
    float spec = pow(max(dot(normal, halfVec), 0.0), 36.0);

    // Smooth color mixing from deep core -> primary -> iridescent rim
    float waveMix = smoothstep(-0.28, 0.32, vDisplacement);
    vec3 baseCol = mix(uColorA, uColorB, waveMix * 0.85 + diff1 * 0.35);
    baseCol = mix(baseCol, uColorC, clamp(fresnel * 1.15 + diff2 * 0.3, 0.0, 1.0));

    // Add crisp studio specular sheen
    vec3 finalCol = baseCol + vec3(1.0, 0.98, 1.0) * spec * 0.75 + uColorC * fresnel * 0.45;

    gl_FragColor = vec4(finalCol, 0.96);
  }
`;

/**
 * Interactive GLSL 3D Liquid-Plasma Orb paired with 3D-perspective floating
 * Studio Engineering Telemetry Cards (Lusion / Vercel / Stripe aesthetic).
 */
export default function CreativeAtelier3D() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mountRef = useRef<HTMLDivElement | null>(null);
  const cardLayerRef = useRef<HTMLDivElement | null>(null);

  const [presetIndex, setPresetIndex] = useState(0);
  const [pulseCount, setPulseCount] = useState(0);

  const presetRef = useRef(0);
  const boostRef = useRef(0);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const width = mount.clientWidth || 440;
    const height = mount.clientHeight || 480;
    const isMobile = window.innerWidth < 640;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
    camera.position.set(0, 0, isMobile ? 5.6 : 5.0);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    mount.appendChild(renderer.domElement);

    const p0 = SHADER_PRESETS[0];

    // 1. High-Res Smooth Sphere with Custom GLSL Organic Plasma Shader
    const orbGeo = new THREE.SphereGeometry(1.42, 96, 96);
    const orbUniforms = {
      uTime: { value: 0 },
      uAmp: { value: 0.22 },
      uMouse: { value: new THREE.Vector2(0, 0) },
      uColorA: { value: new THREE.Color(p0.colorA) },
      uColorB: { value: new THREE.Color(p0.colorB) },
      uColorC: { value: new THREE.Color(p0.colorC) },
    };

    const orbMat = new THREE.ShaderMaterial({
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
      uniforms: orbUniforms,
      transparent: true,
    });

    const orbMesh = new THREE.Mesh(orbGeo, orbMat);
    scene.add(orbMesh);

    // 2. Smooth Translucent Halo Ring around the Orb (Subtle Studio Rim)
    const haloGeo = new THREE.TorusGeometry(1.92, 0.012, 16, 120);
    const haloMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(p0.colorC),
      transparent: true,
      opacity: 0.45,
      blending: THREE.AdditiveBlending,
    });
    const haloRing = new THREE.Mesh(haloGeo, haloMat);
    haloRing.rotation.x = Math.PI / 2.4;
    haloRing.rotation.y = 0.35;
    scene.add(haloRing);

    // 3. Soft Ambient Light Motes (Zero Wireframes)
    const moteCount = isMobile ? 36 : 64;
    const motePositions = new Float32Array(moteCount * 3);
    for (let i = 0; i < moteCount; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const r = 1.9 + Math.random() * 0.9;
      motePositions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      motePositions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      motePositions[i * 3 + 2] = r * Math.cos(phi);
    }
    const moteGeo = new THREE.BufferGeometry();
    moteGeo.setAttribute("position", new THREE.BufferAttribute(motePositions, 3));
    const moteMat = new THREE.PointsMaterial({
      color: 0xffffff,
      size: 0.045,
      transparent: true,
      opacity: 0.65,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const motes = new THREE.Points(moteGeo, moteMat);
    scene.add(motes);

    // 4. Interactive Mouse Tracking for Both Shader & 3D Floating Glass Cards
    let targetMouseX = 0;
    let targetMouseY = 0;
    let smoothMouseX = 0;
    let smoothMouseY = 0;

    const handlePointerMove = (e: PointerEvent) => {
      const box = containerRef.current?.getBoundingClientRect();
      if (!box) return;
      const nx = ((e.clientX - box.left) / box.width - 0.5) * 2;
      const ny = ((e.clientY - box.top) / box.height - 0.5) * 2;
      targetMouseX = Math.max(-1.2, Math.min(1.2, nx));
      targetMouseY = Math.max(-1.2, Math.min(1.2, ny));
    };

    const handlePointerLeave = () => {
      targetMouseX = 0;
      targetMouseY = 0;
    };

    const el = containerRef.current;
    el?.addEventListener("pointermove", handlePointerMove, { passive: true });
    el?.addEventListener("pointerleave", handlePointerLeave);

    const handleResize = () => {
      if (!mount) return;
      const w = mount.clientWidth || 440;
      const h = mount.clientHeight || 480;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", handleResize);

    // 5. Render Loop
    const clock = new THREE.Clock();
    let frameId = 0;

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      smoothMouseX += (targetMouseX - smoothMouseX) * 0.07;
      smoothMouseY += (targetMouseY - smoothMouseY) * 0.07;

      boostRef.current *= 0.92;
      const boost = boostRef.current;

      const active = SHADER_PRESETS[presetRef.current];
      orbUniforms.uColorA.value.lerp(new THREE.Color(active.colorA), 0.07);
      orbUniforms.uColorB.value.lerp(new THREE.Color(active.colorB), 0.07);
      orbUniforms.uColorC.value.lerp(new THREE.Color(active.colorC), 0.07);
      haloMat.color.lerp(new THREE.Color(active.colorC), 0.07);

      orbUniforms.uTime.value = t * (1 + boost * 1.8);
      orbUniforms.uAmp.value = 0.21 + boost * 0.16;
      orbUniforms.uMouse.value.set(smoothMouseX, -smoothMouseY);

      orbMesh.rotation.y = t * 0.22 + smoothMouseX * 0.45;
      orbMesh.rotation.x = smoothMouseY * 0.35;
      orbMesh.scale.setScalar(1 + boost * 0.08);

      haloRing.rotation.z = t * 0.35;
      haloRing.rotation.y = 0.35 + smoothMouseX * 0.3;

      motes.rotation.y = -t * 0.08;
      motes.rotation.x = t * 0.04;

      // Apply smooth 3D perspective tilt to overlaid glass UI layer
      if (cardLayerRef.current) {
        const rotY = smoothMouseX * 8;
        const rotX = -smoothMouseY * 8;
        cardLayerRef.current.style.transform = `perspective(1100px) rotateX(${rotX.toFixed(
          2
        )}deg) rotateY(${rotY.toFixed(2)}deg)`;
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(frameId);
      el?.removeEventListener("pointermove", handlePointerMove);
      el?.removeEventListener("pointerleave", handlePointerLeave);
      window.removeEventListener("resize", handleResize);

      orbGeo.dispose();
      orbMat.dispose();
      haloGeo.dispose();
      haloMat.dispose();
      moteGeo.dispose();
      moteMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === mount) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, []);

  const handleCycleShader = () => {
    try {
      sounds.playClick();
    } catch {}
    const next = (presetIndex + 1) % SHADER_PRESETS.length;
    setPresetIndex(next);
    presetRef.current = next;
    boostRef.current = 1.0;
    setPulseCount((c) => c + 1);
  };

  const active = SHADER_PRESETS[presetIndex];

  return (
    <div
      ref={containerRef}
      onClick={handleCycleShader}
      className="relative w-full h-[380px] xs:h-[420px] sm:h-[470px] lg:h-[520px] flex items-center justify-center select-none cursor-pointer overflow-hidden rounded-2xl bg-[#04040B]/70"
    >
      {/* Dynamic Ambient Backlight matching active GLSL Shader */}
      <div
        className="absolute w-72 h-72 sm:w-80 sm:h-80 rounded-full blur-[95px] transition-colors duration-700 pointer-events-none"
        style={{ backgroundColor: active.glowCss }}
      />

      {/* Real-Time GLSL 3D Morphing Shader Canvas */}
      <div ref={mountRef} className="absolute inset-0 z-10 pointer-events-none" />

      {/* 3D Perspective Floating Studio Engineering HUD Cards */}
      <div
        ref={cardLayerRef}
        className="relative z-20 w-full h-full pointer-events-none transition-transform duration-150 ease-out"
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* Top-Left Floating Live Build Card */}
        <div
          className="absolute top-4 left-3 sm:top-6 sm:left-5 px-3.5 py-2.5 rounded-2xl bg-[#090915]/80 border border-white/15 backdrop-blur-xl shadow-[0_20px_40px_rgba(0,0,0,0.6)] max-w-[205px]"
          style={{ transform: "translateZ(40px)" }}
        >
          <div className="flex items-center gap-2 text-[9px] font-mono uppercase tracking-widest text-zinc-400 mb-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span>EDGE PIPELINE</span>
          </div>
          <div className="font-mono text-[11px] text-white font-semibold flex items-center gap-1.5">
            <Terminal className="w-3.5 h-3.5 text-[#00F0FF] shrink-0" />
            <span>Next.js + WebGL 60FPS</span>
          </div>
          <div className="mt-1.5 flex items-center gap-2 text-[9px] font-mono text-zinc-400">
            <span className="text-emerald-400 font-bold">99/100</span>
            <span>Core Web Vitals</span>
          </div>
        </div>

        {/* Top-Right Floating Shader Telemetry Pill */}
        <div
          className="absolute top-4 right-3 sm:top-6 sm:right-5 px-3 py-2 rounded-xl bg-[#090915]/80 border border-white/15 backdrop-blur-xl shadow-xl hidden xs:flex flex-col items-end"
          style={{ transform: "translateZ(55px)" }}
        >
          <span className="text-[8.5px] font-mono uppercase tracking-widest text-zinc-400">
            SHADER ENGINE
          </span>
          <span className={`text-[10.5px] font-mono font-bold ${active.accentText}`}>
            {active.name}
          </span>
        </div>

        {/* Right Mid Floating Architecture Metric Card */}
        <div
          className="absolute bottom-16 right-3 sm:bottom-20 sm:right-5 px-3.5 py-2.5 rounded-2xl bg-[#090915]/80 border border-white/15 backdrop-blur-xl shadow-[0_20px_45px_rgba(0,0,0,0.65)]"
          style={{ transform: "translateZ(65px)" }}
        >
          <div className="flex items-center gap-2 mb-1">
            <Cpu className="w-3.5 h-3.5 text-[#A28BFF]" />
            <span className="text-[9px] font-mono uppercase tracking-widest text-zinc-400">
              GPU SHADER PASS
            </span>
          </div>
          <div className="flex items-baseline gap-2 font-mono">
            <span className="text-sm font-bold text-white">0.4ms</span>
            <span className="text-[9px] text-emerald-400">FRAME TIME</span>
          </div>
        </div>

        {/* Left Bottom Floating Stack Layer Card */}
        <div
          className="absolute bottom-16 left-3 sm:bottom-20 sm:left-5 px-3 py-2 rounded-2xl bg-[#090915]/80 border border-white/15 backdrop-blur-xl shadow-xl hidden sm:block"
          style={{ transform: "translateZ(50px)" }}
        >
          <div className="flex items-center gap-1.5 text-[9.5px] font-mono text-zinc-200">
            <Layers className="w-3.5 h-3.5 text-[#00F0FF]" />
            <span>3D + Native + SaaS</span>
          </div>
        </div>
      </div>

      {/* Bottom Interactive Shader Control Pill */}
      <div
        onClick={(e) => {
          e.stopPropagation();
          handleCycleShader();
        }}
        className="absolute bottom-3 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2.5 px-4 py-2 rounded-full bg-[#070712]/90 hover:bg-[#101024] border border-white/20 backdrop-blur-xl shadow-[0_10px_30px_rgba(0,0,0,0.75)] transition-all whitespace-nowrap cursor-pointer"
      >
        <Sparkles className={`w-3.5 h-3.5 ${active.accentText}`} />
        <span className="text-[10px] font-mono tracking-wider text-zinc-200 font-semibold">
          {active.code}
        </span>
        <span className="text-white/20">|</span>
        <span className="inline-flex items-center gap-1 text-[10px] font-mono uppercase tracking-wider text-white font-bold">
          <Zap className="w-3 h-3 text-[#00F0FF]" />
          <span>Shift Shader ({pulseCount > 0 ? `#${presetIndex + 1}` : "Tap"})</span>
        </span>
      </div>
    </div>
  );
}
