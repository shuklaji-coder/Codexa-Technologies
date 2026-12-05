"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { sounds } from "@/utils/soundEffects";

const MODE_THEMES = [
  {
    name: "IRIDESCENCE // 01",
    primary: 0x7c5cff,
    secondary: 0x00f0ff,
    badge: "0x7C5CFF // KINETIC CORE",
  },
  {
    name: "CYBER AURORA // 02",
    primary: 0x00f0ff,
    secondary: 0x10b981,
    badge: "0x00F0FF // HOLOGRAM MATRIX",
  },
  {
    name: "ROYAL GOLD // 03",
    primary: 0xe2c792,
    secondary: 0xff6b9e,
    badge: "0xE2C792 // ATELIER EDITION",
  },
];

/**
 * Interactive Awwwards-grade 3D sculptural centerpiece for the Hero stage.
 * Supports drag-to-orbit, hover tilt, and click-to-pulse overdrive mode switching.
 */
export default function CreativeAtelier3D() {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [themeIndex, setThemeIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const pulseRef = useRef(0);
  const themeIndexRef = useRef(0);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 440;
    const height = container.clientHeight || 480;
    const isMobile = window.innerWidth < 640;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(0, 0, isMobile ? 7.4 : 6.4);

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
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.4;
    container.appendChild(renderer.domElement);

    const sculptureGroup = new THREE.Group();
    scene.add(sculptureGroup);

    // 1. Liquid-Chrome Iridescent Torus-Knot Core
    const coreGeo = new THREE.TorusKnotGeometry(1.12, 0.34, 200, 40, 2, 3);
    const coreMat = new THREE.MeshPhysicalMaterial({
      color: 0x141426,
      metalness: 0.94,
      roughness: 0.14,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
      iridescence: 1.0,
      iridescenceIOR: 1.55,
      iridescenceThicknessRange: [120, 680],
      reflectivity: 1.0,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    sculptureGroup.add(coreMesh);

    // 2. Inner Glowing Wireframe Harmonic Shell
    const innerWireGeo = new THREE.IcosahedronGeometry(1.75, 1);
    const innerWireEdges = new THREE.EdgesGeometry(innerWireGeo);
    const innerWireMat = new THREE.LineBasicMaterial({
      color: MODE_THEMES[0].secondary,
      transparent: true,
      opacity: 0.28,
    });
    const innerWire = new THREE.LineSegments(innerWireEdges, innerWireMat);
    sculptureGroup.add(innerWire);

    // 3. Outer Geodesic Crystal Wireframe Cage
    const cageGeo = new THREE.IcosahedronGeometry(2.35, 1);
    const cageEdges = new THREE.EdgesGeometry(cageGeo);
    const cageMat = new THREE.LineBasicMaterial({
      color: MODE_THEMES[0].primary,
      transparent: true,
      opacity: 0.36,
    });
    const cageMesh = new THREE.LineSegments(cageEdges, cageMat);
    sculptureGroup.add(cageMesh);

    // 4. Gyroscopic Orbital Chrome & Neon Rings
    const ring1Geo = new THREE.TorusGeometry(2.15, 0.022, 16, 120);
    const ring1Mat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      emissive: MODE_THEMES[0].primary,
      emissiveIntensity: 0.85,
      metalness: 0.95,
      roughness: 0.1,
    });
    const ring1 = new THREE.Mesh(ring1Geo, ring1Mat);
    ring1.rotation.x = Math.PI / 3;
    sculptureGroup.add(ring1);

    const ring2Geo = new THREE.TorusGeometry(2.58, 0.016, 16, 120);
    const ring2Mat = new THREE.MeshStandardMaterial({
      color: 0xe6e6f5,
      emissive: MODE_THEMES[0].secondary,
      emissiveIntensity: 0.55,
      metalness: 0.95,
      roughness: 0.15,
    });
    const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
    ring2.rotation.y = Math.PI / 4;
    sculptureGroup.add(ring2);

    // 5. Floating Glass Prism Shards
    const shardGroup = new THREE.Group();
    const shardGeo = new THREE.OctahedronGeometry(0.16, 0);
    const shardMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      metalness: 0.1,
      roughness: 0.05,
      transmission: 0.65,
      thickness: 0.5,
      clearcoat: 1.0,
      emissive: MODE_THEMES[0].secondary,
      emissiveIntensity: 0.4,
    });

    const shardOrbitData: {
      mesh: THREE.Mesh;
      radius: number;
      speed: number;
      offset: number;
      yAmp: number;
    }[] = [];

    for (let i = 0; i < 10; i++) {
      const mesh = new THREE.Mesh(shardGeo, shardMat);
      const radius = 2.0 + (i % 3) * 0.45;
      const offset = (i / 10) * Math.PI * 2;
      shardGroup.add(mesh);
      shardOrbitData.push({
        mesh,
        radius,
        speed: 0.35 + (i % 4) * 0.12,
        offset,
        yAmp: 0.7 + (i % 3) * 0.35,
      });
    }
    sculptureGroup.add(shardGroup);

    // 6. Studio 3-Point & Rim Lighting
    const ambient = new THREE.AmbientLight(0xffffff, 0.65);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.8);
    keyLight.position.set(4, 5, 6);
    scene.add(keyLight);

    const violetLight = new THREE.PointLight(MODE_THEMES[0].primary, 5.5, 16);
    violetLight.position.set(-3.5, 2.2, 3.2);
    scene.add(violetLight);

    const cyanLight = new THREE.PointLight(MODE_THEMES[0].secondary, 4.8, 16);
    cyanLight.position.set(3.5, -2.2, 2.8);
    scene.add(cyanLight);

    const rimLight = new THREE.DirectionalLight(0xe2c792, 1.4);
    rimLight.position.set(0, 4, -5);
    scene.add(rimLight);

    // 7. Interactive Drag & Pointer Tilt Physics
    let pointerDown = false;
    let lastX = 0;
    let lastY = 0;
    let velX = 0;
    let velY = 0;
    let targetHoverX = 0;
    let targetHoverY = 0;

    const el = renderer.domElement;

    const onPointerDown = (e: PointerEvent) => {
      pointerDown = true;
      setIsDragging(true);
      lastX = e.clientX;
      lastY = e.clientY;
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      targetHoverX = ((e.clientX - rect.left) / rect.width - 0.5) * 0.8;
      targetHoverY = ((e.clientY - rect.top) / rect.height - 0.5) * 0.8;

      if (pointerDown) {
        const dx = e.clientX - lastX;
        const dy = e.clientY - lastY;
        velY = dx * 0.012;
        velX = dy * 0.012;
        sculptureGroup.rotation.y += velY;
        sculptureGroup.rotation.x += velX;
        lastX = e.clientX;
        lastY = e.clientY;
      }
    };

    const onPointerUp = () => {
      pointerDown = false;
      setIsDragging(false);
    };

    el.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerup", onPointerUp);

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 440;
      const h = container.clientHeight || 480;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", handleResize);

    // 8. Render Loop
    const clock = new THREE.Clock();
    let frameId = 0;

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      // Update theme accent colors smoothly
      const activeTheme = MODE_THEMES[themeIndexRef.current];
      violetLight.color.lerp(new THREE.Color(activeTheme.primary), 0.08);
      cyanLight.color.lerp(new THREE.Color(activeTheme.secondary), 0.08);
      ring1Mat.emissive.lerp(new THREE.Color(activeTheme.primary), 0.08);
      ring2Mat.emissive.lerp(new THREE.Color(activeTheme.secondary), 0.08);
      cageMat.color.lerp(new THREE.Color(activeTheme.primary), 0.08);
      innerWireMat.color.lerp(new THREE.Color(activeTheme.secondary), 0.08);
      shardMat.emissive.lerp(new THREE.Color(activeTheme.secondary), 0.08);

      // Pulse decay
      pulseRef.current *= 0.93;
      const pulseScale = 1 + pulseRef.current * 0.16;

      // Apply inertia when not dragging
      if (!pointerDown) {
        sculptureGroup.rotation.y += velY + 0.0045 + pulseRef.current * 0.05;
        sculptureGroup.rotation.x += velX;
        velX *= 0.94;
        velY *= 0.94;

        // Subtle magnetic hover lean
        sculptureGroup.rotation.x +=
          (targetHoverY * 0.55 - sculptureGroup.rotation.x) * 0.03;
      }

      // Levitation & core twist
      sculptureGroup.position.y = Math.sin(t * 1.4) * 0.14;
      coreMesh.rotation.z = t * 0.18;
      coreMesh.scale.setScalar(pulseScale);

      cageMesh.rotation.y = -t * 0.22;
      cageMesh.rotation.x = t * 0.12;
      cageMesh.scale.setScalar(1 + pulseRef.current * 0.24);

      innerWire.rotation.y = t * 0.32;
      innerWire.rotation.z = -t * 0.18;

      ring1.rotation.z = t * 0.45;
      ring1.rotation.y = Math.sin(t * 0.5) * 0.35;
      ring2.rotation.x = t * 0.35;
      ring2.rotation.z = -t * 0.25;

      for (const s of shardOrbitData) {
        const angle = t * s.speed + s.offset;
        s.mesh.position.set(
          Math.cos(angle) * s.radius,
          Math.sin(angle * 1.6) * s.yAmp,
          Math.sin(angle) * s.radius
        );
        s.mesh.rotation.x = t * 1.4 + s.offset;
        s.mesh.rotation.y = t * 1.1;
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(frameId);
      el.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("resize", handleResize);

      coreGeo.dispose();
      coreMat.dispose();
      innerWireGeo.dispose();
      innerWireEdges.dispose();
      innerWireMat.dispose();
      cageGeo.dispose();
      cageEdges.dispose();
      cageMat.dispose();
      ring1Geo.dispose();
      ring1Mat.dispose();
      ring2Geo.dispose();
      ring2Mat.dispose();
      shardGeo.dispose();
      shardMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  const handleCycleTheme = () => {
    try {
      sounds.playClick();
    } catch {}
    const next = (themeIndex + 1) % MODE_THEMES.length;
    setThemeIndex(next);
    themeIndexRef.current = next;
    pulseRef.current = 1.0;
  };

  const active = MODE_THEMES[themeIndex];

  return (
    <div className="relative w-full h-[360px] xs:h-[400px] sm:h-[460px] lg:h-[520px] flex flex-col items-center justify-center select-none">
      {/* Radial Stage Aura */}
      <div className="absolute inset-8 rounded-full bg-[radial-gradient(circle,rgba(124,92,255,0.22)_0%,rgba(0,240,255,0.08)_45%,transparent_72%)] blur-2xl pointer-events-none" />

      {/* 3D WebGL Canvas Mount */}
      <div
        ref={mountRef}
        className={`w-full h-full relative z-10 ${
          isDragging ? "cursor-grabbing" : "cursor-grab"
        }`}
      />

      {/* Interactive 3D HUD Pill Controls */}
      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#090912]/80 border border-white/15 backdrop-blur-xl shadow-2xl whitespace-nowrap">
        <span className="w-1.5 h-1.5 rounded-full bg-[#00F0FF] animate-pulse" />
        <span className="text-[10px] font-mono tracking-wider text-zinc-300">
          {active.badge}
        </span>
        <span className="text-white/20">|</span>
        <button
          type="button"
          onClick={handleCycleTheme}
          className="text-[10px] font-mono uppercase tracking-wider text-[#A28BFF] hover:text-white transition-colors cursor-pointer font-semibold"
        >
          Shift Shader ↻
        </button>
      </div>

      {/* Top Subtle Drag Instruction */}
      <div className="absolute top-2 right-3 z-20 hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/[0.04] border border-white/10 text-[9px] font-mono uppercase tracking-widest text-zinc-400 pointer-events-none">
        <span>Drag 3D Sculpture</span>
      </div>
    </div>
  );
}
