"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { sounds } from "@/utils/soundEffects";

const CYBER_MODES = [
  {
    name: "QUANTUM CORE // 01",
    primary: 0x00f0ff,
    secondary: 0x7c5cff,
    coreColor: 0x00f0ff,
    badge: "0x00F0FF // NEURAL CORE",
  },
  {
    name: "MATRIX KERNEL // 02",
    primary: 0x10b981,
    secondary: 0x06b6d4,
    coreColor: 0x34d399,
    badge: "0x10B981 // KERNEL MESH",
  },
  {
    name: "PLASMA FORGE // 03",
    primary: 0xf59e0b,
    secondary: 0xff3d71,
    coreColor: 0xffdf73,
    badge: "0xFFDF73 // HYPER REACTOR",
  },
];

/**
 * Interactive 3D Holographic Quantum Neural Core & CAD Telemetry Gyroscope.
 * Features glowing wireframe geodesic shells, 3D neural data nodes, vertical holographic
 * scan ring, segmented tactical orbital arcs, and orbiting micro-satellites.
 */
export default function CreativeAtelier3D() {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [modeIndex, setModeIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const pulseRef = useRef(0);
  const modeIndexRef = useRef(0);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 440;
    const height = container.clientHeight || 480;
    const isMobile = window.innerWidth < 640;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(0, 0, isMobile ? 7.6 : 6.6);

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
    renderer.toneMappingExposure = 1.3;
    container.appendChild(renderer.domElement);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    const initialMode = CYBER_MODES[0];

    // 1. Inner Radiant Plasma Crystal Core (Self-Luminous + Wireframe Facets)
    const innerCoreGeo = new THREE.IcosahedronGeometry(0.62, 0);
    const innerCoreMat = new THREE.MeshBasicMaterial({
      color: initialMode.coreColor,
      transparent: true,
      opacity: 0.9,
      blending: THREE.AdditiveBlending,
    });
    const innerCore = new THREE.Mesh(innerCoreGeo, innerCoreMat);
    rootGroup.add(innerCore);

    const innerShieldGeo = new THREE.IcosahedronGeometry(0.82, 1);
    const innerShieldEdges = new THREE.EdgesGeometry(innerShieldGeo);
    const innerShieldMat = new THREE.LineBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.7,
    });
    const innerShield = new THREE.LineSegments(innerShieldEdges, innerShieldMat);
    rootGroup.add(innerShield);

    // 2. Main Holographic Geodesic Wireframe Globe
    const globeGeo = new THREE.IcosahedronGeometry(1.48, 2);
    const globeEdges = new THREE.EdgesGeometry(globeGeo);
    const globeWireMat = new THREE.LineBasicMaterial({
      color: initialMode.secondary,
      transparent: true,
      opacity: 0.35,
    });
    const globeWire = new THREE.LineSegments(globeEdges, globeWireMat);
    rootGroup.add(globeWire);

    // 3. Glowing Neural Data Nodes around the Globe Surface (Fibonacci Sphere)
    const nodeCount = isMobile ? 140 : 240;
    const nodePositions = new Float32Array(nodeCount * 3);
    const goldenRatio = (1 + Math.sqrt(5)) / 2;
    for (let i = 0; i < nodeCount; i++) {
      const theta = (2 * Math.PI * i) / goldenRatio;
      const phi = Math.acos(1 - (2 * (i + 0.5)) / nodeCount);
      const r = 1.5 + (i % 3) * 0.04;
      nodePositions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      nodePositions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      nodePositions[i * 3 + 2] = r * Math.cos(phi);
    }
    const nodesGeo = new THREE.BufferGeometry();
    nodesGeo.setAttribute("position", new THREE.BufferAttribute(nodePositions, 3));
    const nodesMat = new THREE.PointsMaterial({
      color: initialMode.primary,
      size: isMobile ? 0.07 : 0.055,
      transparent: true,
      opacity: 0.95,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const neuralNodes = new THREE.Points(nodesGeo, nodesMat);
    rootGroup.add(neuralNodes);

    // 4. Vertical Holographic Laser Scanner Ring sweeping up & down
    const scanRingGeo = new THREE.TorusGeometry(1.62, 0.014, 12, 96);
    const scanRingMat = new THREE.MeshBasicMaterial({
      color: initialMode.primary,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
    });
    const scanRing = new THREE.Mesh(scanRingGeo, scanRingMat);
    scanRing.rotation.x = Math.PI / 2;
    rootGroup.add(scanRing);

    // 5. Precision CAD Segmented Telemetry Arcs (3 Tilted Gyroscopes)
    const arcGroup = new THREE.Group();
    rootGroup.add(arcGroup);

    const arc1Geo = new THREE.TorusGeometry(1.92, 0.022, 16, 80, Math.PI * 1.45);
    const arc1Mat = new THREE.MeshBasicMaterial({
      color: initialMode.primary,
      transparent: true,
      opacity: 0.9,
    });
    const arc1 = new THREE.Mesh(arc1Geo, arc1Mat);
    arc1.rotation.set(Math.PI / 3, 0.2, 0);
    arcGroup.add(arc1);

    const arc2Geo = new THREE.TorusGeometry(2.2, 0.018, 16, 80, Math.PI * 1.25);
    const arc2Mat = new THREE.MeshBasicMaterial({
      color: initialMode.secondary,
      transparent: true,
      opacity: 0.85,
    });
    const arc2 = new THREE.Mesh(arc2Geo, arc2Mat);
    arc2.rotation.set(-Math.PI / 4, Math.PI / 3, 0);
    arcGroup.add(arc2);

    const arc3Geo = new THREE.TorusGeometry(2.48, 0.012, 12, 100);
    const arc3Mat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.28,
    });
    const arc3 = new THREE.Mesh(arc3Geo, arc3Mat);
    arc3.rotation.set(Math.PI / 2.2, -0.35, 0);
    arcGroup.add(arc3);

    // Technical Tick Marks on Outer Equatorial Ring
    const tickGroup = new THREE.Group();
    const tickGeo = new THREE.BoxGeometry(0.02, 0.09, 0.02);
    const tickMat = new THREE.MeshBasicMaterial({
      color: initialMode.primary,
      transparent: true,
      opacity: 0.65,
    });
    for (let i = 0; i < 36; i++) {
      const tick = new THREE.Mesh(tickGeo, tickMat);
      const angle = (i / 36) * Math.PI * 2;
      tick.position.set(Math.cos(angle) * 2.48, 0, Math.sin(angle) * 2.48);
      tick.rotation.y = -angle;
      tickGroup.add(tick);
    }
    tickGroup.rotation.set(Math.PI / 2.2 - Math.PI / 2, -0.35, 0);
    arcGroup.add(tickGroup);

    // 6. Orbiting Tech Data Satellites (Glowing Micro-Cubes & Wireframes)
    const satGroup = new THREE.Group();
    const satGeo = new THREE.BoxGeometry(0.14, 0.14, 0.14);
    const satMat = new THREE.MeshBasicMaterial({
      color: initialMode.primary,
      transparent: true,
      opacity: 0.9,
    });
    const satWireGeo = new THREE.EdgesGeometry(new THREE.BoxGeometry(0.22, 0.22, 0.22));
    const satWireMat = new THREE.LineBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.6,
    });

    const satellites: {
      group: THREE.Group;
      radius: number;
      speed: number;
      offset: number;
      tilt: number;
    }[] = [];

    for (let i = 0; i < 6; i++) {
      const g = new THREE.Group();
      g.add(new THREE.Mesh(satGeo, satMat));
      g.add(new THREE.LineSegments(satWireGeo, satWireMat));
      satGroup.add(g);
      satellites.push({
        group: g,
        radius: 2.0 + (i % 3) * 0.28,
        speed: 0.45 + (i % 3) * 0.18,
        offset: (i / 6) * Math.PI * 2,
        tilt: (i % 2 === 0 ? 1 : -1) * (0.4 + i * 0.12),
      });
    }
    rootGroup.add(satGroup);

    // 7. Pointer Drag & Magnetic Hover Physics
    let pointerDown = false;
    let lastX = 0;
    let lastY = 0;
    let velX = 0;
    let velY = 0;
    let hoverX = 0;
    let hoverY = 0;

    const el = renderer.domElement;

    const onPointerDown = (e: PointerEvent) => {
      pointerDown = true;
      setIsDragging(true);
      lastX = e.clientX;
      lastY = e.clientY;
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      hoverX = ((e.clientX - rect.left) / rect.width - 0.5) * 0.7;
      hoverY = ((e.clientY - rect.top) / rect.height - 0.5) * 0.7;

      if (pointerDown) {
        const dx = e.clientX - lastX;
        const dy = e.clientY - lastY;
        velY = dx * 0.012;
        velX = dy * 0.012;
        rootGroup.rotation.y += velY;
        rootGroup.rotation.x += velX;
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

    // 8. 60 FPS Render Loop
    const clock = new THREE.Clock();
    let frameId = 0;

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      const active = CYBER_MODES[modeIndexRef.current];
      const pColor = new THREE.Color(active.primary);
      const sColor = new THREE.Color(active.secondary);
      const cColor = new THREE.Color(active.coreColor);

      innerCoreMat.color.lerp(cColor, 0.08);
      globeWireMat.color.lerp(sColor, 0.08);
      nodesMat.color.lerp(pColor, 0.08);
      scanRingMat.color.lerp(pColor, 0.08);
      arc1Mat.color.lerp(pColor, 0.08);
      arc2Mat.color.lerp(sColor, 0.08);
      tickMat.color.lerp(pColor, 0.08);
      satMat.color.lerp(pColor, 0.08);

      pulseRef.current *= 0.92;
      const boost = pulseRef.current;

      if (!pointerDown) {
        rootGroup.rotation.y += velY + 0.004 + boost * 0.045;
        rootGroup.rotation.x += velX;
        velX *= 0.94;
        velY *= 0.94;
        rootGroup.rotation.x += (hoverY * 0.45 - rootGroup.rotation.x) * 0.03;
      }

      // Levitation & breathing core
      rootGroup.position.y = Math.sin(t * 1.4) * 0.12;

      const coreBreath = 1 + Math.sin(t * 3.2) * 0.08 + boost * 0.35;
      innerCore.scale.setScalar(coreBreath);
      innerCore.rotation.y = t * 1.1;
      innerCore.rotation.x = t * 0.7;

      innerShield.rotation.y = -t * 0.6;
      innerShield.rotation.z = t * 0.4;
      innerShield.scale.setScalar(1 + boost * 0.25);

      globeWire.rotation.y = t * 0.16;
      neuralNodes.rotation.y = t * 0.16;

      // Holographic vertical laser scan wave
      const scanY = Math.sin(t * 1.6) * 1.38;
      scanRing.position.y = scanY;
      const scanScale = Math.sqrt(Math.max(0.1, 1 - Math.pow(scanY / 1.55, 2)));
      scanRing.scale.set(scanScale, scanScale, 1);

      // Gyroscopic CAD rings
      arc1.rotation.z = t * 0.55;
      arc2.rotation.z = -t * 0.42;
      tickGroup.rotation.y = t * 0.25;

      // Orbiting data satellites
      for (const s of satellites) {
        const a = t * s.speed + s.offset;
        s.group.position.set(
          Math.cos(a) * s.radius,
          Math.sin(a) * Math.sin(s.tilt) * s.radius,
          Math.sin(a) * Math.cos(s.tilt) * s.radius
        );
        s.group.rotation.x = t * 1.8;
        s.group.rotation.y = t * 1.4;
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

      innerCoreGeo.dispose();
      innerCoreMat.dispose();
      innerShieldGeo.dispose();
      innerShieldEdges.dispose();
      innerShieldMat.dispose();
      globeGeo.dispose();
      globeEdges.dispose();
      globeWireMat.dispose();
      nodesGeo.dispose();
      nodesMat.dispose();
      scanRingGeo.dispose();
      scanRingMat.dispose();
      arc1Geo.dispose();
      arc1Mat.dispose();
      arc2Geo.dispose();
      arc2Mat.dispose();
      arc3Geo.dispose();
      arc3Mat.dispose();
      tickGeo.dispose();
      tickMat.dispose();
      satGeo.dispose();
      satMat.dispose();
      satWireGeo.dispose();
      satWireMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  const handleCycleMode = () => {
    try {
      sounds.playClick();
    } catch {}
    const next = (modeIndex + 1) % CYBER_MODES.length;
    setModeIndex(next);
    modeIndexRef.current = next;
    pulseRef.current = 1.0;
  };

  const active = CYBER_MODES[modeIndex];

  return (
    <div className="relative w-full h-[360px] xs:h-[400px] sm:h-[460px] lg:h-[520px] flex flex-col items-center justify-center select-none">
      {/* Radial Hologram Stage Glow */}
      <div className="absolute inset-8 rounded-full bg-[radial-gradient(circle,rgba(0,240,255,0.22)_0%,rgba(124,92,255,0.16)_45%,transparent_72%)] blur-2xl pointer-events-none" />

      {/* 3D WebGL Canvas Mount */}
      <div
        ref={mountRef}
        className={`w-full h-full relative z-10 ${
          isDragging ? "cursor-grabbing" : "cursor-grab"
        }`}
      />

      {/* Interactive Telemetry Pill Controls */}
      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#070712]/85 border border-[#00F0FF]/30 backdrop-blur-xl shadow-[0_0_25px_rgba(0,240,255,0.2)] whitespace-nowrap">
        <span className="w-1.5 h-1.5 rounded-full bg-[#00F0FF] animate-pulse" />
        <span className="text-[10px] font-mono tracking-wider text-zinc-200">
          {active.badge}
        </span>
        <span className="text-white/20">|</span>
        <button
          type="button"
          onClick={handleCycleMode}
          className="text-[10px] font-mono uppercase tracking-wider text-[#00F0FF] hover:text-white transition-colors cursor-pointer font-bold"
        >
          Overdrive Mode ⚡
        </button>
      </div>

      {/* Top Subtle Hologram Tag */}
      <div className="absolute top-2 right-3 z-20 hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/[0.04] border border-[#00F0FF]/25 text-[9px] font-mono uppercase tracking-widest text-[#00F0FF] pointer-events-none">
        <span>Drag 360° • Neural Core</span>
      </div>
    </div>
  );
}
