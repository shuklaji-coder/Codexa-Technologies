"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { sounds } from "@/utils/soundEffects";
import { Coffee, Laptop, Zap } from "lucide-react";

const STUDIO_VIBES = [
  {
    name: "NIGHT CODER // VIOLET",
    accentHex: 0x7c5cff,
    secondaryHex: 0x00f0ff,
    screenHex: "#00F0FF",
    accentClass: "text-[#A28BFF]",
    glowCss: "rgba(124, 92, 255, 0.28)",
  },
  {
    name: "DEEP WORK // CYBER CYAN",
    accentHex: 0x00f0ff,
    secondaryHex: 0x10b981,
    screenHex: "#10B981",
    accentClass: "text-[#00F0FF]",
    glowCss: "rgba(0, 240, 255, 0.25)",
  },
  {
    name: "SHIPPING DAY // GOLD",
    accentHex: 0xf59e0b,
    secondaryHex: 0xec4899,
    screenHex: "#FFDF73",
    accentClass: "text-amber-300",
    glowCss: "rgba(245, 158, 11, 0.24)",
  },
];

/**
 * Generates an animated live-code screen CanvasTexture for the MacBook display.
 */
function createLaptopCodeCanvas() {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 340;
  return canvas;
}

function paintLaptopCode(
  canvas: HTMLCanvasElement,
  time: number,
  accentHex: string,
  turbo: boolean
) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const w = canvas.width;
  const h = canvas.height;

  ctx.fillStyle = "#080B14";
  ctx.fillRect(0, 0, w, h);

  // Top IDE Window Chrome
  ctx.fillStyle = "#111626";
  ctx.fillRect(0, 0, w, 28);
  ["#FF5F56", "#FFBD2E", "#27C93F"].forEach((col, i) => {
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.arc(16 + i * 16, 14, 4.5, 0, Math.PI * 2);
    ctx.fill();
  });

  ctx.fillStyle = "#94A3B8";
  ctx.font = "bold 11px monospace";
  ctx.fillText("techlifa-studio // App.tsx", 75, 18);

  // Left File Explorer Sidebar
  ctx.fillStyle = "#0B0F1C";
  ctx.fillRect(0, 28, 92, h - 28);
  ctx.strokeStyle = "rgba(255,255,255,0.06)";
  ctx.beginPath();
  ctx.moveTo(92, 28);
  ctx.lineTo(92, h);
  ctx.stroke();

  const files = ["Hero3D.tsx", "Scene.glsl", "Shaders.ts", "ApiRoute.ts", "Deploy.sh"];
  files.forEach((f, idx) => {
    ctx.fillStyle = idx === 0 ? accentHex : "#64748B";
    ctx.font = "10px monospace";
    ctx.fillText(f, 12, 52 + idx * 22);
  });

  // Animated Syntax-Highlighted Code Lines
  const scrollSpeed = turbo ? 55 : 22;
  const scrollY = (time * scrollSpeed) % 240;

  const lineColors = [accentHex, "#A78BFA", "#34D399", "#FBBF24", "#F472B6", "#E2E8F0"];
  const codeWidths = [160, 240, 120, 290, 195, 220, 140, 265, 180, 210, 150, 280];

  ctx.save();
  ctx.beginPath();
  ctx.rect(102, 34, w - 110, h - 68);
  ctx.clip();

  for (let i = 0; i < 24; i++) {
    const y = 46 + i * 20 - scrollY;
    const drawLine = (yPos: number) => {
      if (yPos < 20 || yPos > h - 20) return;
      ctx.fillStyle = "#334155";
      ctx.font = "10px monospace";
      ctx.fillText(String((i % 12) + 1).padStart(2, "0"), 108, yPos);

      const indent = (i % 3) * 16;
      const barW = codeWidths[i % codeWidths.length];
      ctx.fillStyle = lineColors[i % lineColors.length];
      ctx.globalAlpha = 0.85;
      ctx.fillRect(132 + indent, yPos - 8, barW * 0.45, 7);

      ctx.fillStyle = lineColors[(i + 2) % lineColors.length];
      ctx.globalAlpha = 0.65;
      ctx.fillRect(132 + indent + barW * 0.48, yPos - 8, barW * 0.35, 7);
      ctx.globalAlpha = 1;
    };
    drawLine(y);
    drawLine(y + 240);
  }
  ctx.restore();

  // Blinking Cursor in Code
  if (Math.floor(time * (turbo ? 6 : 3)) % 2 === 0) {
    ctx.fillStyle = accentHex;
    ctx.fillRect(210, 140, 6, 13);
  }

  // Bottom Terminal Bar
  ctx.fillStyle = "#0D1322";
  ctx.fillRect(92, h - 34, w - 92, 34);
  ctx.fillStyle = "#10B981";
  ctx.font = "bold 11px monospace";
  ctx.fillText(
    turbo ? ">> TURBO BUILD: 60 FPS ARMED ⚡" : "✓ Ready on localhost:3000 (14ms)",
    104,
    h - 13
  );
}

/**
 * Generates back-of-lid glowing Techlifa emblem texture for the MacBook lid.
 */
function createLidLogoTexture(accentHex: string) {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 340;
  const ctx = canvas.getContext("2d")!;

  ctx.fillStyle = "#1E2436";
  ctx.fillRect(0, 0, 512, 340);

  // Subtle brushed aluminum lines
  ctx.strokeStyle = "rgba(255,255,255,0.03)";
  for (let y = 0; y < 340; y += 3) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(512, y);
    ctx.stroke();
  }

  // Centered glowing diamond / TECHLIFA mark
  ctx.save();
  ctx.translate(256, 160);
  ctx.strokeStyle = accentHex;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(0, -28);
  ctx.lineTo(28, 0);
  ctx.lineTo(0, 28);
  ctx.lineTo(-28, 0);
  ctx.closePath();
  ctx.stroke();

  ctx.fillStyle = "#FFFFFF";
  ctx.font = "bold 18px sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("TECHLIFA", 0, 58);
  ctx.restore();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Interactive 3D Stylized Developer Sitting at Studio Desk Working on Laptop.
 */
export default function CreativeAtelier3D() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mountRef = useRef<HTMLDivElement | null>(null);

  const [vibeIndex, setVibeIndex] = useState(0);
  const [isTurbo, setIsTurbo] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const vibeRef = useRef(0);
  const turboRef = useRef(false);
  const updateLidTexRef = useRef<((hex: string) => void) | null>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const width = mount.clientWidth || 440;
    const height = mount.clientHeight || 480;
    const isMobile = window.innerWidth < 640;

    const scene = new THREE.Scene();

    // Front-Right 3/4 Studio Camera showing developer face + laptop + desk cleanly
    const camera = new THREE.PerspectiveCamera(35, width / height, 0.1, 100);
    camera.position.set(isMobile ? 3.9 : 3.4, isMobile ? 2.15 : 1.95, isMobile ? 4.3 : 3.85);
    camera.lookAt(0, 0.35, 0);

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
    renderer.toneMappingExposure = 1.2;
    mount.appendChild(renderer.domElement);

    // ================= STUDIO LIGHTING =================
    const hemi = new THREE.HemisphereLight(0xe2e8f0, 0x0f172a, 1.35);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.0);
    keyLight.position.set(4, 6, 5);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(STUDIO_VIBES[0].accentHex, 2.2);
    rimLight.position.set(-4, 3, -4);
    scene.add(rimLight);

    const screenLight = new THREE.PointLight(STUDIO_VIBES[0].secondaryHex, 3.8, 5.5);
    screenLight.position.set(0, 0.65, 0.32);
    scene.add(screenLight);

    const deskGlowLight = new THREE.PointLight(STUDIO_VIBES[0].accentHex, 2.6, 5);
    deskGlowLight.position.set(0, -0.05, 0.45);
    scene.add(deskGlowLight);

    const stageRoot = new THREE.Group();
    scene.add(stageRoot);

    // ================= MATERIALS =================
    const deskTopMat = new THREE.MeshStandardMaterial({
      color: 0x161b2a,
      metalness: 0.25,
      roughness: 0.45,
    });
    const metalMat = new THREE.MeshStandardMaterial({
      color: 0x64748b,
      metalness: 0.72,
      roughness: 0.28,
    });
    const aluminumMat = new THREE.MeshStandardMaterial({
      color: 0xcbd5e1,
      metalness: 0.75,
      roughness: 0.22,
    });
    const chairMat = new THREE.MeshStandardMaterial({
      color: 0x1e2436,
      metalness: 0.2,
      roughness: 0.65,
    });
    const neonMat = new THREE.MeshBasicMaterial({
      color: STUDIO_VIBES[0].accentHex,
    });
    const hoodieMat = new THREE.MeshStandardMaterial({
      color: 0x3b2f80,
      metalness: 0.08,
      roughness: 0.78,
    });
    const skinMat = new THREE.MeshStandardMaterial({
      color: 0xf0be9b,
      metalness: 0.05,
      roughness: 0.55,
    });
    const hairMat = new THREE.MeshStandardMaterial({
      color: 0x12131c,
      metalness: 0.1,
      roughness: 0.75,
    });
    const pantsMat = new THREE.MeshStandardMaterial({
      color: 0x171c2b,
      metalness: 0.05,
      roughness: 0.85,
    });
    const shoeMat = new THREE.MeshStandardMaterial({
      color: 0xf8fafc,
      metalness: 0.1,
      roughness: 0.45,
    });
    const glassesMat = new THREE.MeshStandardMaterial({
      color: 0x0f172a,
      metalness: 0.6,
      roughness: 0.2,
    });
    const eyeMat = new THREE.MeshBasicMaterial({ color: 0x0b0f19 });

    // ================= 1. STUDIO DESK & RGB TRIM =================
    const deskGroup = new THREE.Group();
    stageRoot.add(deskGroup);

    // Circular subtle studio floor pad
    const floorPad = new THREE.Mesh(
      new THREE.CylinderGeometry(2.1, 2.2, 0.05, 48),
      new THREE.MeshStandardMaterial({ color: 0x0b0f1d, metalness: 0.3, roughness: 0.6 })
    );
    floorPad.position.y = -0.82;
    deskGroup.add(floorPad);

    const floorRing = new THREE.Mesh(
      new THREE.TorusGeometry(2.12, 0.015, 12, 64),
      neonMat
    );
    floorRing.rotation.x = Math.PI / 2;
    floorRing.position.y = -0.79;
    deskGroup.add(floorRing);

    // Desk Tabletop
    const deskTop = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.08, 1.3), deskTopMat);
    deskTop.position.set(0, 0.06, 0.48);
    deskGroup.add(deskTop);

    // Desk Rear RGB Strip
    const deskLed = new THREE.Mesh(new THREE.BoxGeometry(2.54, 0.025, 0.03), neonMat);
    deskLed.position.set(0, 0.055, 1.135);
    deskGroup.add(deskLed);

    // Desk Mat
    const deskMatMesh = new THREE.Mesh(
      new THREE.BoxGeometry(1.55, 0.012, 0.72),
      new THREE.MeshStandardMaterial({ color: 0x0b0f19, roughness: 0.9 })
    );
    deskMatMesh.position.set(0, 0.106, 0.46);
    deskGroup.add(deskMatMesh);

    // 2 Sleek Steel Desk Legs
    const legGeo = new THREE.BoxGeometry(0.08, 0.86, 0.85);
    [-1.12, 1.12].forEach((lx) => {
      const leg = new THREE.Mesh(legGeo, metalMat);
      leg.position.set(lx, -0.37, 0.48);
      deskGroup.add(leg);
    });

    // Steaming Coffee Mug on Desk Right (Developer's Left)
    const mugGroup = new THREE.Group();
    mugGroup.position.set(0.88, 0.19, 0.32);
    const mugBody = new THREE.Mesh(
      new THREE.CylinderGeometry(0.085, 0.075, 0.18, 20),
      new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.3 })
    );
    mugGroup.add(mugBody);
    const coffeeTop = new THREE.Mesh(
      new THREE.CylinderGeometry(0.075, 0.075, 0.01, 20),
      new THREE.MeshStandardMaterial({ color: 0x3f2314, roughness: 0.2 })
    );
    coffeeTop.position.y = 0.086;
    mugGroup.add(coffeeTop);
    const mugHandle = new THREE.Mesh(
      new THREE.TorusGeometry(0.055, 0.014, 10, 20, Math.PI),
      new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.3 })
    );
    mugHandle.rotation.z = -Math.PI / 2;
    mugHandle.position.set(0.08, 0, 0);
    mugGroup.add(mugHandle);
    deskGroup.add(mugGroup);

    // Rising Steam Wisps above Mug
    const steamMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.35,
    });
    const steamGeo = new THREE.SphereGeometry(0.028, 8, 8);
    const steamWisps: { mesh: THREE.Mesh; phase: number }[] = [];
    for (let i = 0; i < 4; i++) {
      const wisp = new THREE.Mesh(steamGeo, steamMat);
      mugGroup.add(wisp);
      steamWisps.push({ mesh: wisp, phase: i * 0.55 });
    }

    // Small Desk Succulent Plant on Desk Left
    const potGroup = new THREE.Group();
    potGroup.position.set(-0.94, 0.18, 0.65);
    const pot = new THREE.Mesh(
      new THREE.CylinderGeometry(0.09, 0.07, 0.15, 16),
      new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.6 })
    );
    potGroup.add(pot);
    const plantMat = new THREE.MeshStandardMaterial({ color: 0x10b981, roughness: 0.5 });
    for (let i = 0; i < 5; i++) {
      const leaf = new THREE.Mesh(new THREE.ConeGeometry(0.035, 0.13, 8), plantMat);
      const a = (i / 5) * Math.PI * 2;
      leaf.position.set(Math.cos(a) * 0.035, 0.1, Math.sin(a) * 0.035);
      leaf.rotation.z = -Math.cos(a) * 0.35;
      leaf.rotation.x = Math.sin(a) * 0.35;
      potGroup.add(leaf);
    }
    deskGroup.add(potGroup);

    // ================= 2. MACBOOK PRO LAPTOP (FACING DEVELOPER AT -Z) =================
    const laptopGroup = new THREE.Group();
    laptopGroup.position.set(0, 0.125, 0.42);
    deskGroup.add(laptopGroup);

    // Laptop Base
    const laptopBase = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.03, 0.64), aluminumMat);
    laptopGroup.add(laptopBase);

    // Dark Keyboard Well on Base
    const kbMesh = new THREE.Mesh(
      new THREE.BoxGeometry(0.76, 0.01, 0.3),
      new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.4 })
    );
    kbMesh.position.set(0, 0.016, -0.06);
    laptopGroup.add(kbMesh);

    // Trackpad
    const trackpad = new THREE.Mesh(
      new THREE.BoxGeometry(0.32, 0.008, 0.19),
      new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.5, roughness: 0.3 })
    );
    trackpad.position.set(0, 0.016, 0.19);
    laptopGroup.add(trackpad);

    // Laptop Display Screen (Angled toward Developer at -Z, Back Lid facing +Z)
    const codeCanvas = createLaptopCodeCanvas();
    paintLaptopCode(codeCanvas, 0, STUDIO_VIBES[0].screenHex, false);
    const codeTexture = new THREE.CanvasTexture(codeCanvas);
    codeTexture.colorSpace = THREE.SRGBColorSpace;

    let lidLogoTex = createLidLogoTexture(STUDIO_VIBES[0].screenHex);

    const lidScreenMat = new THREE.MeshBasicMaterial({ map: codeTexture });
    const lidBackMat = new THREE.MeshStandardMaterial({
      map: lidLogoTex,
      emissive: new THREE.Color(0x1e293b),
      emissiveIntensity: 0.25,
      metalness: 0.55,
      roughness: 0.3,
    });

    const lidGroup = new THREE.Group();
    lidGroup.position.set(0, 0.015, 0.31); // hinge near +Z edge of laptop
    lidGroup.rotation.x = 0.24; // tilts slightly back (+Z) so developer at -Z sees screen!
    laptopGroup.add(lidGroup);

    const lidMaterials = [
      aluminumMat, // right
      aluminumMat, // left
      aluminumMat, // top
      aluminumMat, // bottom
      lidBackMat, // +Z front/back facing camera
      lidScreenMat, // -Z facing developer
    ];
    const lidMesh = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.62, 0.025), lidMaterials);
    lidMesh.position.y = 0.31;
    lidGroup.add(lidMesh);

    // ================= 3. ERGONOMIC STUDIO CHAIR (AT -Z BEHIND DEVELOPER) =================
    const chairGroup = new THREE.Group();
    chairGroup.position.set(0, -0.22, -0.62);
    stageRoot.add(chairGroup);

    const seat = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.11, 0.72), chairMat);
    chairGroup.add(seat);

    const backrest = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.96, 0.11), chairMat);
    backrest.position.set(0, 0.5, -0.34);
    backrest.rotation.x = -0.1;
    chairGroup.add(backrest);

    // Accent strip on chair backrest
    const chairAccent = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.04, 0.12), neonMat);
    chairAccent.position.set(0, 0.85, -0.37);
    chairAccent.rotation.x = -0.1;
    chairGroup.add(chairAccent);

    // Hydraulic Stem & 5-Star Base
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.065, 0.5, 16), metalMat);
    stem.position.y = -0.3;
    chairGroup.add(stem);

    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2;
      const spoke = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.04, 0.42), metalMat);
      spoke.position.set(Math.sin(a) * 0.2, -0.54, Math.cos(a) * 0.2);
      spoke.rotation.y = a;
      chairGroup.add(spoke);
    }

    // ================= 4. STYLIZED 3D DEVELOPER WORKING AT LAPTOP =================
    const devGroup = new THREE.Group();
    devGroup.position.set(0, -0.14, -0.55); // Seated in chair, facing +Z toward laptop
    stageRoot.add(devGroup);

    // Seated Legs (Thighs extending toward desk + Lower Legs down to floor)
    [-0.17, 0.17].forEach((lx) => {
      const thigh = new THREE.Mesh(new THREE.CapsuleGeometry(0.105, 0.38, 10, 16), pantsMat);
      thigh.rotation.x = Math.PI / 2;
      thigh.position.set(lx, 0.02, 0.25);
      devGroup.add(thigh);

      const shin = new THREE.Mesh(new THREE.CapsuleGeometry(0.088, 0.42, 10, 16), pantsMat);
      shin.position.set(lx, -0.25, 0.46);
      devGroup.add(shin);

      const sneaker = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.09, 0.25), shoeMat);
      sneaker.position.set(lx, -0.56, 0.52);
      devGroup.add(sneaker);
    });

    // Upper Body Group (leans gently forward while coding)
    const torsoGroup = new THREE.Group();
    torsoGroup.position.set(0, 0.08, 0.02);
    torsoGroup.rotation.x = 0.12; // natural coding lean toward laptop
    devGroup.add(torsoGroup);

    // Cozy Tech Hoodie Torso
    const torsoMesh = new THREE.Mesh(new THREE.CapsuleGeometry(0.24, 0.36, 12, 24), hoodieMat);
    torsoMesh.scale.set(1.12, 1, 0.78);
    torsoMesh.position.y = 0.32;
    torsoGroup.add(torsoMesh);

    // Hoodie Collar Rim
    const collar = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.045, 10, 24), hoodieMat);
    collar.rotation.x = Math.PI / 2;
    collar.position.set(0, 0.58, 0.01);
    torsoGroup.add(collar);

    // Neck
    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.09, 0.14, 16), skinMat);
    neck.position.y = 0.64;
    torsoGroup.add(neck);

    // Head Group (Animates subtle music nod & thinking tilt)
    const headGroup = new THREE.Group();
    headGroup.position.set(0, 0.84, 0.03);
    torsoGroup.add(headGroup);

    // Sculpted Head
    const headMesh = new THREE.Mesh(new THREE.SphereGeometry(0.22, 28, 28), skinMat);
    headMesh.scale.set(0.95, 1.06, 0.98);
    headGroup.add(headMesh);

    // Modern Hair Cap + Front Quiff
    const hairBack = new THREE.Mesh(
      new THREE.SphereGeometry(0.23, 24, 24, 0, Math.PI * 2, 0, Math.PI * 0.58),
      hairMat
    );
    hairBack.rotation.x = -0.35;
    hairBack.position.set(0, 0.02, -0.02);
    headGroup.add(hairBack);

    const hairFront = new THREE.Mesh(new THREE.CapsuleGeometry(0.075, 0.18, 8, 12), hairMat);
    hairFront.rotation.z = Math.PI / 2 - 0.15;
    hairFront.position.set(0, 0.16, 0.12);
    headGroup.add(hairFront);

    // Eyes (with blink scaling!)
    const leftEye = new THREE.Mesh(new THREE.SphereGeometry(0.022, 12, 12), eyeMat);
    leftEye.position.set(-0.072, 0.015, 0.195);
    headGroup.add(leftEye);

    const rightEye = new THREE.Mesh(new THREE.SphereGeometry(0.022, 12, 12), eyeMat);
    rightEye.position.set(0.072, 0.015, 0.195);
    headGroup.add(rightEye);

    // Stylish Tech Glasses
    const glassRimGeo = new THREE.TorusGeometry(0.056, 0.008, 8, 24);
    const leftRim = new THREE.Mesh(glassRimGeo, glassesMat);
    leftRim.position.set(-0.074, 0.015, 0.21);
    headGroup.add(leftRim);

    const rightRim = new THREE.Mesh(glassRimGeo, glassesMat);
    rightRim.position.set(0.074, 0.015, 0.21);
    headGroup.add(rightRim);

    const bridge = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.01, 0.01), glassesMat);
    bridge.position.set(0, 0.02, 0.21);
    headGroup.add(bridge);

    // Subtle Cyan Lens Glare
    const lensMat = new THREE.MeshBasicMaterial({
      color: STUDIO_VIBES[0].secondaryHex,
      transparent: true,
      opacity: 0.22,
    });
    [-0.074, 0.074].forEach((gx) => {
      const lens = new THREE.Mesh(new THREE.CircleGeometry(0.052, 20), lensMat);
      lens.position.set(gx, 0.015, 0.208);
      headGroup.add(lens);
    });

    // Over-Ear Studio Headphones with Neon Glow Rings
    const headband = new THREE.Mesh(
      new THREE.TorusGeometry(0.245, 0.024, 12, 28, Math.PI),
      glassesMat
    );
    headband.position.y = 0.02;
    headGroup.add(headband);

    [-0.23, 0.23].forEach((hx) => {
      const earCup = new THREE.Mesh(
        new THREE.CylinderGeometry(0.08, 0.08, 0.06, 20),
        glassesMat
      );
      earCup.rotation.z = Math.PI / 2;
      earCup.position.set(hx, 0.01, -0.01);
      headGroup.add(earCup);

      const ledRing = new THREE.Mesh(new THREE.TorusGeometry(0.058, 0.008, 8, 24), neonMat);
      ledRing.rotation.y = Math.PI / 2;
      ledRing.position.set(hx + (hx > 0 ? 0.032 : -0.032), 0.01, -0.01);
      headGroup.add(ledRing);
    });

    // Articulated Arms & Typing Hands reaching cleanly onto Laptop Keyboard
    const createArm = (side: -1 | 1) => {
      const shoulder = new THREE.Group();
      shoulder.position.set(side * 0.29, 0.48, 0.03);
      torsoGroup.add(shoulder);

      const upperArm = new THREE.Mesh(
        new THREE.CapsuleGeometry(0.075, 0.24, 8, 16),
        hoodieMat
      );
      upperArm.position.set(side * 0.04, -0.14, 0.1);
      upperArm.rotation.x = -0.58;
      upperArm.rotation.z = side * 0.18;
      shoulder.add(upperArm);

      // Elbow pivot
      const elbow = new THREE.Group();
      elbow.position.set(side * 0.08, -0.27, 0.24);
      shoulder.add(elbow);

      const forearm = new THREE.Mesh(
        new THREE.CapsuleGeometry(0.062, 0.24, 8, 16),
        hoodieMat
      );
      forearm.rotation.x = Math.PI / 2 - 0.12;
      forearm.rotation.z = -side * 0.16;
      forearm.position.set(-side * 0.04, -0.02, 0.16);
      elbow.add(forearm);

      const hand = new THREE.Mesh(new THREE.SphereGeometry(0.062, 16, 16), skinMat);
      hand.scale.set(0.95, 0.72, 1.15);
      hand.position.set(-side * 0.08, -0.04, 0.34);
      elbow.add(hand);

      return { shoulder, elbow, hand };
    };

    const leftArm = createArm(-1);
    const rightArm = createArm(1);

    // ================= 5. FLOATING HOLOGRAPHIC CODE PARTICLES =================
    const moteGeo = new THREE.OctahedronGeometry(0.04, 0);
    const moteMat = new THREE.MeshBasicMaterial({
      color: STUDIO_VIBES[0].secondaryHex,
      transparent: true,
      opacity: 0.75,
    });
    const motes: { mesh: THREE.Mesh; radius: number; yBase: number; speed: number; offset: number }[] = [];
    for (let i = 0; i < 8; i++) {
      const m = new THREE.Mesh(moteGeo, moteMat);
      stageRoot.add(m);
      motes.push({
        mesh: m,
        radius: 1.5 + (i % 3) * 0.28,
        yBase: 0.3 + (i % 4) * 0.35,
        speed: 0.4 + (i % 3) * 0.15,
        offset: (i / 8) * Math.PI * 2,
      });
    }

    // Dynamic Lid Logo Updater
    updateLidTexRef.current = (hex: string) => {
      const nextLid = createLidLogoTexture(hex);
      lidBackMat.map?.dispose();
      lidBackMat.map = nextLid;
      lidBackMat.needsUpdate = true;
      lidLogoTex = nextLid;
    };

    // ================= DRAG & HOVER CAMERA ORBIT =================
    let pointerDown = false;
    let lastX = 0;
    let lastY = 0;
    let orbitY = 0.08;
    let orbitX = 0;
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
        hoverX = ((e.clientX - rect.left) / rect.width - 0.5) * 0.25;
        hoverY = ((e.clientY - rect.top) / rect.height - 0.5) * 0.18;
      }
      if (pointerDown) {
        const dx = e.clientX - lastX;
        const dy = e.clientY - lastY;
        orbitY += dx * 0.011;
        orbitX = Math.max(-0.35, Math.min(0.4, orbitX + dy * 0.008));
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

    // ================= 60 FPS ANIMATION LOOP =================
    const clock = new THREE.Clock();
    let frameId = 0;
    let lastScreenPaint = 0;

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      const activeVibe = STUDIO_VIBES[vibeRef.current];
      const turbo = turboRef.current;

      // Smoothly lerp studio lighting & neon trims
      const aCol = new THREE.Color(activeVibe.accentHex);
      const sCol = new THREE.Color(activeVibe.secondaryHex);
      neonMat.color.lerp(aCol, 0.08);
      rimLight.color.lerp(aCol, 0.08);
      deskGlowLight.color.lerp(aCol, 0.08);
      screenLight.color.lerp(sCol, 0.08);
      lensMat.color.lerp(sCol, 0.08);
      moteMat.color.lerp(sCol, 0.08);

      // Repaint live laptop code screen at ~20 FPS for ultra-low CPU overhead
      if (t - lastScreenPaint > 0.05) {
        paintLaptopCode(codeCanvas, t, activeVibe.screenHex, turbo);
        codeTexture.needsUpdate = true;
        lastScreenPaint = t;
      }

      // Gentle studio turntable float when not dragging
      if (!pointerDown) {
        orbitY += Math.sin(t * 0.4) * 0.0012;
        orbitX += (hoverY * 0.45 - orbitX) * 0.04;
      }
      stageRoot.rotation.y = orbitY + hoverX * 0.55;
      stageRoot.rotation.x = orbitX;

      // Rapid realistic typing motion on Left & Right Elbows/Hands
      const typeFreq = turbo ? 22 : 12.5;
      const isThinkingPause = !turbo && Math.sin(t * 0.9) > 0.85;
      const typeAmp = isThinkingPause ? 0.02 : 0.085;

      leftArm.elbow.rotation.x = Math.sin(t * typeFreq) * typeAmp;
      rightArm.elbow.rotation.x = Math.cos(t * typeFreq * 1.07) * typeAmp;
      leftArm.elbow.rotation.y = Math.sin(t * 3.1) * 0.04;
      rightArm.elbow.rotation.y = Math.cos(t * 2.7) * 0.04;

      // Head listening to music nod + screen scan
      headGroup.rotation.x = 0.08 + Math.sin(t * (turbo ? 6 : 2.6)) * 0.045;
      headGroup.rotation.y = Math.sin(t * 1.1) * 0.08;
      headGroup.rotation.z = Math.sin(t * 0.8) * 0.035;

      // Natural Eye Blink every ~3.6 seconds
      const blinkCycle = t % 3.6;
      const eyeScaleY = blinkCycle > 3.45 && blinkCycle < 3.56 ? 0.12 : 1.0;
      leftEye.scale.y = eyeScaleY;
      rightEye.scale.y = eyeScaleY;

      // Screen flicker light while typing
      screenLight.intensity = 3.4 + Math.sin(t * 16) * 0.35;

      // Rising Coffee Mug Steam
      for (const sw of steamWisps) {
        const cycle = (t * 0.45 + sw.phase) % 1;
        sw.mesh.position.set(
          Math.sin(t * 2 + sw.phase) * 0.025,
          0.11 + cycle * 0.26,
          Math.cos(t * 1.8 + sw.phase) * 0.02
        );
        const s = 0.5 + Math.sin(cycle * Math.PI) * 0.8;
        sw.mesh.scale.setScalar(s);
      }

      // Orbiting code motes
      for (const m of motes) {
        const a = t * m.speed + m.offset;
        m.mesh.position.set(
          Math.cos(a) * m.radius,
          m.yBase + Math.sin(t * 1.6 + m.offset) * 0.12,
          Math.sin(a) * m.radius
        );
        m.mesh.rotation.x = t * 1.4;
        m.mesh.rotation.y = t * 1.1;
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

      codeTexture.dispose();
      lidLogoTex.dispose();
      floorPad.geometry.dispose();
      floorRing.geometry.dispose();
      deskTop.geometry.dispose();
      deskLed.geometry.dispose();
      deskMatMesh.geometry.dispose();
      legGeo.dispose();
      mugBody.geometry.dispose();
      coffeeTop.geometry.dispose();
      mugHandle.geometry.dispose();
      steamGeo.dispose();
      pot.geometry.dispose();
      laptopBase.geometry.dispose();
      kbMesh.geometry.dispose();
      trackpad.geometry.dispose();
      lidMesh.geometry.dispose();
      seat.geometry.dispose();
      backrest.geometry.dispose();
      chairAccent.geometry.dispose();
      stem.geometry.dispose();
      headMesh.geometry.dispose();
      hairBack.geometry.dispose();
      hairFront.geometry.dispose();
      glassRimGeo.dispose();
      headband.geometry.dispose();
      moteGeo.dispose();

      deskTopMat.dispose();
      metalMat.dispose();
      aluminumMat.dispose();
      chairMat.dispose();
      neonMat.dispose();
      hoodieMat.dispose();
      skinMat.dispose();
      hairMat.dispose();
      pantsMat.dispose();
      shoeMat.dispose();
      glassesMat.dispose();
      eyeMat.dispose();
      lensMat.dispose();
      lidScreenMat.dispose();
      lidBackMat.dispose();
      steamMat.dispose();
      moteMat.dispose();

      renderer.dispose();
      if (renderer.domElement.parentNode === mount) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, []);

  const handleToggleTurbo = () => {
    try {
      sounds.playClick();
    } catch {}
    const next = !isTurbo;
    setIsTurbo(next);
    turboRef.current = next;
  };

  const handleCycleVibe = () => {
    try {
      sounds.playClick();
    } catch {}
    const next = (vibeIndex + 1) % STUDIO_VIBES.length;
    setVibeIndex(next);
    vibeRef.current = next;
    updateLidTexRef.current?.(STUDIO_VIBES[next].screenHex);
  };

  const active = STUDIO_VIBES[vibeIndex];

  return (
    <div
      ref={containerRef}
      className="relative w-full h-[380px] xs:h-[420px] sm:h-[470px] lg:h-[520px] flex flex-col items-center justify-center select-none overflow-hidden rounded-2xl bg-[#04040B]/70"
    >
      {/* Dynamic Studio Room Backlight */}
      <div
        className="absolute w-72 h-72 sm:w-80 sm:h-80 rounded-full blur-[95px] transition-colors duration-700 pointer-events-none"
        style={{ backgroundColor: active.glowCss }}
      />

      {/* Top Live Studio Tag */}
      <div className="absolute top-3 left-3 right-3 z-20 flex items-center justify-between pointer-events-none">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#090915]/85 border border-white/15 backdrop-blur-md">
          <Laptop className={`w-3.5 h-3.5 ${active.accentClass}`} />
          <span className="text-[10px] font-mono font-bold tracking-wider text-white">
            {active.name}
          </span>
        </div>

        <span className="hidden xs:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/[0.04] border border-white/10 text-[9px] font-mono uppercase tracking-widest text-zinc-400">
          <span>Drag 360° • Watch Code</span>
        </span>
      </div>

      {/* 3D WebGL Developer Studio Mount */}
      <div
        ref={mountRef}
        className={`w-full h-full relative z-10 ${
          isDragging ? "cursor-grabbing" : "cursor-grab"
        }`}
      />

      {/* Bottom Interactive Controls */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2 p-1.5 rounded-full bg-[#070712]/90 border border-white/15 backdrop-blur-xl shadow-[0_10px_30px_rgba(0,0,0,0.8)] whitespace-nowrap">
        <button
          type="button"
          onClick={handleToggleTurbo}
          className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[10px] font-mono uppercase tracking-wider font-bold transition-all cursor-pointer ${
            isTurbo
              ? "bg-[#00F0FF] text-black shadow-[0_0_18px_rgba(0,240,255,0.65)]"
              : "bg-white/[0.08] text-white hover:bg-white/[0.15]"
          }`}
        >
          <Zap className="w-3 h-3" />
          <span>{isTurbo ? "Turbo Sprint ON" : "Turbo Coding"}</span>
        </button>

        <button
          type="button"
          onClick={handleCycleVibe}
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/[0.06] hover:bg-white/[0.14] text-[10px] font-mono uppercase tracking-wider font-bold text-zinc-200 hover:text-white transition-all cursor-pointer"
        >
          <Coffee className={`w-3 h-3 ${active.accentClass}`} />
          <span>Shift Vibe</span>
        </button>
      </div>
    </div>
  );
}
