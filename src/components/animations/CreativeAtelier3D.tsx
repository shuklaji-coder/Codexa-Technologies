"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { sounds } from "@/utils/soundEffects";
import { Cpu, Layers, Zap } from "lucide-react";

const CHIP_THEMES = [
  {
    name: "NPU-X9 // CYBER CYAN",
    primary: "#00F0FF",
    secondary: "#7C5CFF",
    hexPrimary: 0x00f0ff,
    hexSecondary: 0x7c5cff,
    accentClass: "text-[#00F0FF]",
    glowCss: "rgba(0, 240, 255, 0.24)",
  },
  {
    name: "TENSOR // MATRIX",
    primary: "#10B981",
    secondary: "#38BDF8",
    hexPrimary: 0x10b981,
    hexSecondary: 0x38bdf8,
    accentClass: "text-emerald-400",
    glowCss: "rgba(16, 185, 129, 0.24)",
  },
  {
    name: "SILICON // GOLD",
    primary: "#FFDF73",
    secondary: "#EC4899",
    hexPrimary: 0xffdf73,
    hexSecondary: 0xec4899,
    accentClass: "text-amber-300",
    glowCss: "rgba(255, 223, 115, 0.22)",
  },
];

/**
 * Generates paired Albedo + Emissive CanvasTextures for the 3D PCB substrate
 * so micro-traces, buses, and solder pads glow crisply without heavy geometry.
 */
function createPcbTextures(primaryHex: string, secondaryHex: string) {
  const size = 1024;
  const diffCanvas = document.createElement("canvas");
  diffCanvas.width = size;
  diffCanvas.height = size;
  const dCtx = diffCanvas.getContext("2d")!;

  const emCanvas = document.createElement("canvas");
  emCanvas.width = size;
  emCanvas.height = size;
  const eCtx = emCanvas.getContext("2d")!;

  // Base deep obsidian-slate PCB mask
  dCtx.fillStyle = "#0B101D";
  dCtx.fillRect(0, 0, size, size);

  eCtx.fillStyle = "#000000";
  eCtx.fillRect(0, 0, size, size);

  // Micro-grid etching
  dCtx.strokeStyle = "rgba(255,255,255,0.04)";
  dCtx.lineWidth = 1;
  for (let i = 0; i <= size; i += 32) {
    dCtx.beginPath();
    dCtx.moveTo(i, 0);
    dCtx.lineTo(i, size);
    dCtx.stroke();
    dCtx.beginPath();
    dCtx.moveTo(0, i);
    dCtx.lineTo(size, i);
    dCtx.stroke();
  }

  // Draw crisp 45-degree routed copper/neon data buses radiating from center
  const drawBus = (
    x1: number,
    y1: number,
    x2: number,
    y2: number,
    x3: number,
    y3: number,
    color: string,
    glowAlpha: number
  ) => {
    [dCtx, eCtx].forEach((ctx, idx) => {
      ctx.save();
      ctx.strokeStyle = color;
      ctx.globalAlpha = idx === 1 ? glowAlpha : 0.9;
      ctx.lineWidth = 3.5;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.lineTo(x3, y3);
      ctx.stroke();

      // Terminal solder pad
      ctx.fillStyle = "#F5C451";
      ctx.beginPath();
      ctx.arc(x3, y3, 5.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });
  };

  const c = size / 2;
  const lanes = 14;
  for (let i = -lanes; i <= lanes; i++) {
    if (Math.abs(i) < 2) continue;
    const offset = i * 24;
    const isAlt = i % 2 === 0;
    const traceColor = isAlt ? primaryHex : secondaryHex;
    const alpha = isAlt ? 0.78 : 0.6;

    // North traces
    drawBus(c + offset * 0.55, c - 130, c + offset * 0.85, c - 240, c + offset * 0.95, 56, traceColor, alpha);
    // South traces
    drawBus(c + offset * 0.55, c + 130, c + offset * 0.85, c + 240, c + offset * 0.95, size - 56, traceColor, alpha);
    // West traces
    drawBus(c - 130, c + offset * 0.55, c - 240, c + offset * 0.85, 56, c + offset * 0.95, traceColor, alpha);
    // East traces
    drawBus(c + 130, c + offset * 0.55, c + 240, c + offset * 0.85, size - 56, c + offset * 0.95, traceColor, alpha);
  }

  // Outer perimeter silkscreen & gold contact frame
  dCtx.strokeStyle = "rgba(245, 196, 81, 0.5)";
  dCtx.lineWidth = 4;
  dCtx.strokeRect(24, 24, size - 48, size - 48);

  // Technical silkscreen labels
  dCtx.fillStyle = "#E2E8F0";
  dCtx.font = "bold 22px monospace";
  dCtx.fillText("TECHLIFA // NPU-X9", 46, 58);
  dCtx.fillStyle = primaryHex;
  dCtx.font = "18px monospace";
  dCtx.fillText("QUANTUM SILICON REV 4.2", 46, size - 42);
  dCtx.fillText("PCIe 6.0 • 128-CORE", size - 255, size - 42);

  const map = new THREE.CanvasTexture(diffCanvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 8;

  const emissiveMap = new THREE.CanvasTexture(emCanvas);
  emissiveMap.colorSpace = THREE.SRGBColorSpace;
  emissiveMap.anisotropy = 8;

  return { map, emissiveMap };
}

/**
 * Generates procedural Tensor Silicon Die etching texture with glowing compute blocks.
 */
function createDieTexture(primaryHex: string, secondaryHex: string) {
  const size = 512;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d")!;

  ctx.fillStyle = "#060812";
  ctx.fillRect(0, 0, size, size);

  // 8x8 Tensor Core Compute Matrix
  const pad = 44;
  const gridSize = size - pad * 2;
  const cells = 8;
  const step = gridSize / cells;

  for (let r = 0; r < cells; r++) {
    for (let c = 0; c < cells; c++) {
      // Leave center 2x2 for brand emblem
      if (r >= 3 && r <= 4 && c >= 3 && c <= 4) continue;
      const x = pad + c * step + 4;
      const y = pad + r * step + 4;
      const w = step - 8;
      const isPrimary = (r + c) % 2 === 0;
      ctx.fillStyle = isPrimary ? `${primaryHex}33` : `${secondaryHex}33`;
      ctx.fillRect(x, y, w, w);
      ctx.strokeStyle = isPrimary ? primaryHex : secondaryHex;
      ctx.lineWidth = 1.5;
      ctx.strokeRect(x, y, w, w);

      // Tiny ALU dot
      ctx.fillStyle = "#FFFFFF";
      ctx.fillRect(x + w / 2 - 2, y + w / 2 - 2, 4, 4);
    }
  }

  // Center Glowing AI Core Emblem
  ctx.fillStyle = "#0B0F1F";
  ctx.fillRect(pad + 3 * step, pad + 3 * step, step * 2, step * 2);
  ctx.strokeStyle = primaryHex;
  ctx.lineWidth = 3;
  ctx.strokeRect(pad + 3 * step, pad + 3 * step, step * 2, step * 2);

  ctx.fillStyle = "#FFFFFF";
  ctx.textAlign = "center";
  ctx.font = "bold 20px monospace";
  ctx.fillText("TECHLIFA", size / 2, size / 2 - 2);
  ctx.fillStyle = primaryHex;
  ctx.font = "bold 13px monospace";
  ctx.fillText("AI-CORE", size / 2, size / 2 + 18);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

/**
 * Interactive 3D Quantum AI Chipset centerpiece with procedural PCB traces,
 * glowing Tensor silicon die, gold BGA pins, exploded cooling fins, and rising data packets.
 */
export default function CreativeAtelier3D() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mountRef = useRef<HTMLDivElement | null>(null);

  const [themeIndex, setThemeIndex] = useState(0);
  const [isExploded, setIsExploded] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const explodedRef = useRef(false);
  const themeIndexRef = useRef(0);
  const updateTextureRef = useRef<((idx: number) => void) | null>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const width = mount.clientWidth || 440;
    const height = mount.clientHeight || 480;
    const isMobile = window.innerWidth < 640;

    const scene = new THREE.Scene();

    // Crisp Isometric 3/4 Engineering Angle
    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100);
    camera.position.set(isMobile ? 4.4 : 3.9, isMobile ? 3.5 : 3.1, isMobile ? 4.8 : 4.2);
    camera.lookAt(0, 0.15, 0);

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
    renderer.toneMappingExposure = 1.25;
    mount.appendChild(renderer.domElement);

    // Rich Multi-Directional Studio Lighting (keeps titanium/gold bright & crisp)
    const hemiLight = new THREE.HemisphereLight(0xdbeafe, 0x0b0d18, 1.35);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.4);
    keyLight.position.set(5, 8, 5);
    scene.add(keyLight);

    const cyanRimLight = new THREE.DirectionalLight(0x00f0ff, 2.0);
    cyanRimLight.position.set(-5, 3, -4);
    scene.add(cyanRimLight);

    const coreGlowLight = new THREE.PointLight(0x00f0ff, 4.5, 8);
    coreGlowLight.position.set(0, 0.85, 0);
    scene.add(coreGlowLight);

    const pinWarmLight = new THREE.PointLight(0xffdf73, 2.2, 9);
    pinWarmLight.position.set(2.5, 0.4, 2.5);
    scene.add(pinWarmLight);

    const chipRoot = new THREE.Group();
    scene.add(chipRoot);

    const t0 = CHIP_THEMES[0];
    let currentPcb = createPcbTextures(t0.primary, t0.secondary);
    let currentDie = createDieTexture(t0.primary, t0.secondary);

    // ================= LAYER 1: PCB SUBSTRATE BOARD =================
    const pcbSideMat = new THREE.MeshStandardMaterial({
      color: 0x151c2e,
      metalness: 0.45,
      roughness: 0.4,
    });
    const pcbTopMat = new THREE.MeshStandardMaterial({
      map: currentPcb.map,
      emissive: new THREE.Color(0xffffff),
      emissiveMap: currentPcb.emissiveMap,
      emissiveIntensity: 0.95,
      roughness: 0.35,
      metalness: 0.35,
    });

    const pcbMaterials = [
      pcbSideMat,
      pcbSideMat,
      pcbTopMat, // top face
      pcbSideMat,
      pcbSideMat,
      pcbSideMat,
    ];
    const pcbGeo = new THREE.BoxGeometry(3.2, 0.14, 3.2);
    const pcbMesh = new THREE.Mesh(pcbGeo, pcbMaterials);
    chipRoot.add(pcbMesh);

    // Gold Edge Contact Pins & Corner Torx Bolts
    const goldMat = new THREE.MeshStandardMaterial({
      color: 0xf5c451,
      metalness: 0.78,
      roughness: 0.24,
    });
    const pinGeo = new THREE.BoxGeometry(0.055, 0.04, 0.16);
    const pinsGroup = new THREE.Group();
    for (let i = -10; i <= 10; i++) {
      if (i % 2 === 0) continue;
      const offset = i * 0.135;
      // Front/Back edge pins
      const pFront = new THREE.Mesh(pinGeo, goldMat);
      pFront.position.set(offset, 0.06, 1.54);
      pinsGroup.add(pFront);

      const pBack = new THREE.Mesh(pinGeo, goldMat);
      pBack.position.set(offset, 0.06, -1.54);
      pinsGroup.add(pBack);

      // Left/Right edge pins
      const pLeft = new THREE.Mesh(pinGeo, goldMat);
      pLeft.rotation.y = Math.PI / 2;
      pLeft.position.set(-1.54, 0.06, offset);
      pinsGroup.add(pLeft);

      const pRight = new THREE.Mesh(pinGeo, goldMat);
      pRight.rotation.y = Math.PI / 2;
      pRight.position.set(1.54, 0.06, offset);
      pinsGroup.add(pRight);
    }
    chipRoot.add(pinsGroup);

    // 4 Corner Brushed Steel Mounting Bolts
    const boltGeo = new THREE.CylinderGeometry(0.08, 0.08, 0.19, 12);
    const boltMat = new THREE.MeshStandardMaterial({
      color: 0xcbd5e1,
      metalness: 0.72,
      roughness: 0.25,
    });
    [
      [-1.38, -1.38],
      [1.38, -1.38],
      [-1.38, 1.38],
      [1.38, 1.38],
    ].forEach(([bx, bz]) => {
      const bolt = new THREE.Mesh(boltGeo, boltMat);
      bolt.position.set(bx, 0.04, bz);
      chipRoot.add(bolt);
    });

    // ================= LAYER 2: TITANIUM SOCKET & SILICON TENSOR DIE =================
    const dieLayer = new THREE.Group();
    chipRoot.add(dieLayer);

    // Socket Rim Bracket
    const bracketMat = new THREE.MeshStandardMaterial({
      color: 0x334155,
      metalness: 0.68,
      roughness: 0.28,
    });
    const bracketGeo = new THREE.BoxGeometry(1.68, 0.1, 1.68);
    const bracketMesh = new THREE.Mesh(bracketGeo, bracketMat);
    bracketMesh.position.y = 0.11;
    dieLayer.add(bracketMesh);

    // Central Etched Silicon Die
    const dieMat = new THREE.MeshStandardMaterial({
      map: currentDie,
      emissive: new THREE.Color(0xffffff),
      emissiveMap: currentDie,
      emissiveIntensity: 0.9,
      roughness: 0.2,
      metalness: 0.4,
    });
    const dieGeo = new THREE.BoxGeometry(1.36, 0.12, 1.36);
    const dieMesh = new THREE.Mesh(dieGeo, dieMat);
    dieMesh.position.y = 0.16;
    dieLayer.add(dieMesh);

    // ================= LAYER 3: GLOWING NEURAL ENERGY MATRIX (INNER LAYER) =================
    const energyLayer = new THREE.Group();
    chipRoot.add(energyLayer);

    const energyRingGeo = new THREE.RingGeometry(0.62, 0.72, 48);
    const energyRingMat = new THREE.MeshBasicMaterial({
      color: t0.hexPrimary,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.8,
      blending: THREE.AdditiveBlending,
    });
    const energyRing = new THREE.Mesh(energyRingGeo, energyRingMat);
    energyRing.rotation.x = Math.PI / 2;
    energyRing.position.y = 0.26;
    energyLayer.add(energyRing);

    // ================= LAYER 4: SAPPHIRE VAPOR CHAMBER & PRECISION COOLING FINS =================
    const heatsinkLayer = new THREE.Group();
    chipRoot.add(heatsinkLayer);

    const glassCoverGeo = new THREE.BoxGeometry(1.52, 0.05, 1.52);
    const glassCoverMat = new THREE.MeshPhysicalMaterial({
      color: 0x94a3b8,
      metalness: 0.1,
      roughness: 0.08,
      transmission: 0.72,
      transparent: true,
      opacity: 0.7,
      clearcoat: 1.0,
    });
    const glassCover = new THREE.Mesh(glassCoverGeo, glassCoverMat);
    glassCover.position.y = 0.28;
    heatsinkLayer.add(glassCover);

    // 9 Brushed Aluminum / Anodized Precision Cooling Fins
    const finGeo = new THREE.BoxGeometry(1.34, 0.22, 0.045);
    const finMat = new THREE.MeshStandardMaterial({
      color: 0x475569,
      metalness: 0.65,
      roughness: 0.28,
    });
    const finGlowStripGeo = new THREE.BoxGeometry(1.36, 0.02, 0.05);
    const finGlowStripMat = new THREE.MeshBasicMaterial({
      color: t0.hexPrimary,
      transparent: true,
      opacity: 0.85,
    });

    for (let i = -4; i <= 4; i++) {
      const zPos = i * 0.145;
      const fin = new THREE.Mesh(finGeo, finMat);
      fin.position.set(0, 0.42, zPos);
      heatsinkLayer.add(fin);

      // Glowing neon top edge on alternating fins
      if (i % 2 === 0) {
        const strip = new THREE.Mesh(finGlowStripGeo, finGlowStripMat);
        strip.position.set(0, 0.535, zPos);
        heatsinkLayer.add(strip);
      }
    }

    // ================= LAYER 5: FLOATING HOLOGRAPHIC BOUNDING FRAME & RISING DATA PACKETS =================
    const hudFrameLayer = new THREE.Group();
    chipRoot.add(hudFrameLayer);

    const frameGeo = new THREE.EdgesGeometry(new THREE.BoxGeometry(1.95, 0.08, 1.95));
    const frameMat = new THREE.LineBasicMaterial({
      color: t0.hexPrimary,
      transparent: true,
      opacity: 0.6,
    });
    const hudFrame = new THREE.LineSegments(frameGeo, frameMat);
    hudFrame.position.y = 0.78;
    hudFrameLayer.add(hudFrame);

    // 28 Rising Neon Data Packets streaming above the chip
    const packetGeo = new THREE.BoxGeometry(0.05, 0.14, 0.05);
    const packetMat = new THREE.MeshBasicMaterial({
      color: t0.hexPrimary,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
    });
    const packets: {
      mesh: THREE.Mesh;
      x: number;
      z: number;
      speed: number;
      phase: number;
    }[] = [];

    for (let i = 0; i < 28; i++) {
      const mesh = new THREE.Mesh(packetGeo, packetMat);
      const x = (Math.random() - 0.5) * 2.5;
      const z = (Math.random() - 0.5) * 2.5;
      chipRoot.add(mesh);
      packets.push({
        mesh,
        x,
        z,
        speed: 0.55 + Math.random() * 0.85,
        phase: Math.random() * 2.2,
      });
    }

    // Dynamic Theme Texture Updater
    updateTextureRef.current = (idx: number) => {
      const th = CHIP_THEMES[idx];
      const nextPcb = createPcbTextures(th.primary, th.secondary);
      const nextDie = createDieTexture(th.primary, th.secondary);

      pcbTopMat.map?.dispose();
      pcbTopMat.emissiveMap?.dispose();
      pcbTopMat.map = nextPcb.map;
      pcbTopMat.emissiveMap = nextPcb.emissiveMap;
      pcbTopMat.needsUpdate = true;

      dieMat.map?.dispose();
      dieMat.emissiveMap?.dispose();
      dieMat.map = nextDie;
      dieMat.emissiveMap = nextDie;
      dieMat.needsUpdate = true;

      currentPcb = nextPcb;
      currentDie = nextDie;
    };

    // ================= POINTER DRAG & TILT PHYSICS =================
    let pointerDown = false;
    let lastX = 0;
    let lastY = 0;
    let dragRotY = 0;
    let dragRotX = 0;
    let hoverX = 0;
    let hoverY = 0;

    const el = mount;

    const onPointerDown = (e: PointerEvent) => {
      pointerDown = true;
      setIsDragging(true);
      lastX = e.clientX;
      lastY = e.clientY;
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = containerRef.current?.getBoundingClientRect();
      if (rect) {
        hoverX = ((e.clientX - rect.left) / rect.width - 0.5) * 0.4;
        hoverY = ((e.clientY - rect.top) / rect.height - 0.5) * 0.3;
      }
      if (pointerDown) {
        const dx = e.clientX - lastX;
        const dy = e.clientY - lastY;
        dragRotY += dx * 0.01;
        dragRotX = Math.max(-0.45, Math.min(0.45, dragRotX + dy * 0.008));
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
      if (!mount) return;
      const w = mount.clientWidth || 440;
      const h = mount.clientHeight || 480;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", handleResize);

    // ================= 60 FPS RENDER LOOP =================
    const clock = new THREE.Clock();
    let frameId = 0;
    let explodeLerp = 0;

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      const targetTheme = CHIP_THEMES[themeIndexRef.current];
      const pCol = new THREE.Color(targetTheme.hexPrimary);
      const sCol = new THREE.Color(targetTheme.hexSecondary);

      coreGlowLight.color.lerp(pCol, 0.1);
      cyanRimLight.color.lerp(sCol, 0.1);
      energyRingMat.color.lerp(pCol, 0.1);
      finGlowStripMat.color.lerp(pCol, 0.1);
      frameMat.color.lerp(pCol, 0.1);
      packetMat.color.lerp(pCol, 0.1);

      // Exploded architecture vertical expansion
      const targetExplode = explodedRef.current ? 1 : 0;
      explodeLerp += (targetExplode - explodeLerp) * 0.08;

      dieLayer.position.y = explodeLerp * 0.25;
      energyLayer.position.y = explodeLerp * 0.55;
      heatsinkLayer.position.y = explodeLerp * 0.92;
      hudFrameLayer.position.y = explodeLerp * 1.25;

      // Smooth idle spin + drag rotation + hover lean
      if (!pointerDown) {
        dragRotY += 0.0032;
        dragRotX += (hoverY * 0.5 - dragRotX) * 0.04;
      }

      chipRoot.rotation.y = dragRotY + hoverX * 0.5;
      chipRoot.rotation.x = dragRotX;
      chipRoot.position.y = Math.sin(t * 1.4) * 0.07 - explodeLerp * 0.25;

      // Inner pulse ring & bounding HUD animation
      const pulseScale = 1 + Math.sin(t * 3.0) * 0.08;
      energyRing.scale.setScalar(pulseScale);
      energyRing.rotation.z = t * 0.6;
      hudFrame.rotation.y = -t * 0.25;

      // Rising data packets
      for (const pk of packets) {
        const yCycle = ((t * pk.speed + pk.phase) % 1.8);
        pk.mesh.position.set(pk.x, 0.22 + yCycle, pk.z);
        pk.mesh.scale.y = 0.6 + Math.sin((yCycle / 1.8) * Math.PI) * 0.9;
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

      currentPcb.map.dispose();
      currentPcb.emissiveMap.dispose();
      currentDie.dispose();
      pcbGeo.dispose();
      pcbSideMat.dispose();
      pcbTopMat.dispose();
      pinGeo.dispose();
      goldMat.dispose();
      boltGeo.dispose();
      boltMat.dispose();
      bracketGeo.dispose();
      bracketMat.dispose();
      dieGeo.dispose();
      dieMat.dispose();
      energyRingGeo.dispose();
      energyRingMat.dispose();
      glassCoverGeo.dispose();
      glassCoverMat.dispose();
      finGeo.dispose();
      finMat.dispose();
      finGlowStripGeo.dispose();
      finGlowStripMat.dispose();
      frameGeo.dispose();
      frameMat.dispose();
      packetGeo.dispose();
      packetMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === mount) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, []);

  const handleToggleExplode = () => {
    try {
      sounds.playClick();
    } catch {}
    const next = !isExploded;
    setIsExploded(next);
    explodedRef.current = next;
  };

  const handleCycleTheme = () => {
    try {
      sounds.playClick();
    } catch {}
    const next = (themeIndex + 1) % CHIP_THEMES.length;
    setThemeIndex(next);
    themeIndexRef.current = next;
    updateTextureRef.current?.(next);
  };

  const active = CHIP_THEMES[themeIndex];

  return (
    <div
      ref={containerRef}
      className="relative w-full h-[380px] xs:h-[420px] sm:h-[470px] lg:h-[520px] flex flex-col items-center justify-center select-none overflow-hidden rounded-2xl bg-[#04040B]/70"
    >
      {/* Dynamic Silicon Backlight */}
      <div
        className="absolute w-72 h-72 sm:w-80 sm:h-80 rounded-full blur-[95px] transition-colors duration-700 pointer-events-none"
        style={{ backgroundColor: active.glowCss }}
      />

      {/* Top Architecture Telemetry Overlay */}
      <div className="absolute top-3 left-3 right-3 z-20 flex items-center justify-between pointer-events-none">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#090915]/85 border border-white/15 backdrop-blur-md">
          <Cpu className={`w-3.5 h-3.5 ${active.accentClass}`} />
          <span className="text-[10px] font-mono font-bold tracking-wider text-white">
            {active.name}
          </span>
        </div>

        <span className="hidden xs:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/[0.04] border border-white/10 text-[9px] font-mono uppercase tracking-widest text-zinc-400">
          <span>Drag 360°</span>
        </span>
      </div>

      {/* 3D WebGL Quantum Chipset Canvas */}
      <div
        ref={mountRef}
        className={`w-full h-full relative z-10 ${
          isDragging ? "cursor-grabbing" : "cursor-grab"
        }`}
      />

      {/* Bottom Interactive Engineering Controls */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2 p-1.5 rounded-full bg-[#070712]/90 border border-white/15 backdrop-blur-xl shadow-[0_10px_30px_rgba(0,0,0,0.8)] whitespace-nowrap">
        <button
          type="button"
          onClick={handleToggleExplode}
          className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[10px] font-mono uppercase tracking-wider font-bold transition-all cursor-pointer ${
            isExploded
              ? "bg-[#00F0FF] text-black shadow-[0_0_18px_rgba(0,240,255,0.65)]"
              : "bg-white/[0.08] text-white hover:bg-white/[0.15]"
          }`}
        >
          <Layers className="w-3 h-3" />
          <span>{isExploded ? "Assemble Chip" : "Explode Layers"}</span>
        </button>

        <button
          type="button"
          onClick={handleCycleTheme}
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/[0.06] hover:bg-white/[0.14] text-[10px] font-mono uppercase tracking-wider font-bold text-zinc-200 hover:text-white transition-all cursor-pointer"
        >
          <Zap className={`w-3 h-3 ${active.accentClass}`} />
          <span>Shift Core</span>
        </button>
      </div>
    </div>
  );
}
