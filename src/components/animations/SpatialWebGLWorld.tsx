"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

/**
 * Full-viewport persistent 3D WebGL background stage.
 * Creates true spatial Z-depth across the entire site with scroll-reactive
 * camera drift, 3D starfield depth, and floating wireframe studio monoliths.
 */
export default function SpatialWebGLWorld() {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = window.innerWidth;
    const height = window.innerHeight;
    const isMobile = width < 768;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x030307, 0.028);

    const camera = new THREE.PerspectiveCamera(55, width / height, 0.1, 120);
    camera.position.set(0, 0, 18);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isMobile,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    container.appendChild(renderer.domElement);

    // 1. 3D Deep Space Particle Field
    const particleCount = isMobile ? 220 : 520;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    const palette = [
      new THREE.Color(0x7c5cff),
      new THREE.Color(0x00f0ff),
      new THREE.Color(0xf5f3ee),
      new THREE.Color(0xe2c792),
    ];

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 48;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 58;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 44 - 6;

      const c = palette[i % palette.length];
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }

    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    starGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    const starMat = new THREE.PointsMaterial({
      size: isMobile ? 0.14 : 0.11,
      vertexColors: true,
      transparent: true,
      opacity: 0.72,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const starField = new THREE.Points(starGeo, starMat);
    scene.add(starField);

    // 2. Floating Peripheral Wireframe Architectural Shards
    const artifactGroup = new THREE.Group();
    scene.add(artifactGroup);

    const shardGeometries = [
      new THREE.OctahedronGeometry(1.1, 0),
      new THREE.IcosahedronGeometry(1.3, 0),
      new THREE.TorusGeometry(1.4, 0.03, 12, 64),
      new THREE.TetrahedronGeometry(1.0, 0),
    ];

    const wireMaterials = [
      new THREE.MeshBasicMaterial({
        color: 0x7c5cff,
        wireframe: true,
        transparent: true,
        opacity: 0.16,
      }),
      new THREE.MeshBasicMaterial({
        color: 0x00f0ff,
        wireframe: true,
        transparent: true,
        opacity: 0.14,
      }),
      new THREE.MeshBasicMaterial({
        color: 0xe2c792,
        wireframe: true,
        transparent: true,
        opacity: 0.12,
      }),
    ];

    const shards: {
      mesh: THREE.Mesh;
      baseY: number;
      speedX: number;
      speedY: number;
      phase: number;
    }[] = [];

    const shardCount = isMobile ? 6 : 12;
    for (let i = 0; i < shardCount; i++) {
      const geo = shardGeometries[i % shardGeometries.length];
      const mat = wireMaterials[i % wireMaterials.length];
      const mesh = new THREE.Mesh(geo, mat);

      // Push artifacts to outer edges so center typography stays razor sharp
      const side = i % 2 === 0 ? -1 : 1;
      const x = side * (6 + Math.random() * 11);
      const y = (Math.random() - 0.5) * 32;
      const z = -4 - Math.random() * 18;

      mesh.position.set(x, y, z);
      const scale = 0.7 + Math.random() * 1.1;
      mesh.scale.setScalar(scale);

      artifactGroup.add(mesh);
      shards.push({
        mesh,
        baseY: y,
        speedX: (Math.random() - 0.5) * 0.25,
        speedY: (Math.random() - 0.5) * 0.35,
        phase: Math.random() * Math.PI * 2,
      });
    }

    // 3. Mouse Parallax & Scroll Telemetry
    let targetMouseX = 0;
    let targetMouseY = 0;
    let scrollProgress = 0;

    const handleMouseMove = (e: MouseEvent) => {
      targetMouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      targetMouseY = -(e.clientY / window.innerHeight - 0.5) * 2;
    };

    const handleScroll = () => {
      const maxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
      );
      scrollProgress = window.scrollY / maxScroll;
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    const handleResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", handleResize);

    // 4. Animation Loop
    const clock = new THREE.Clock();
    let frameId = 0;

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      // Smooth camera parallax + scroll depth glide
      const desiredCamX = targetMouseX * 1.15;
      const desiredCamY = targetMouseY * 0.85 - scrollProgress * 12;
      const desiredCamZ = 18 - Math.sin(scrollProgress * Math.PI) * 3.5;

      camera.position.x += (desiredCamX - camera.position.x) * 0.04;
      camera.position.y += (desiredCamY - camera.position.y) * 0.04;
      camera.position.z += (desiredCamZ - camera.position.z) * 0.04;
      camera.lookAt(0, desiredCamY * 0.4, -6);

      starField.rotation.y = elapsed * 0.015 + scrollProgress * 0.65;
      starField.rotation.x = scrollProgress * 0.25;

      for (const item of shards) {
        item.mesh.rotation.x += 0.003 + item.speedX * 0.01;
        item.mesh.rotation.y += 0.004 + item.speedY * 0.01;
        item.mesh.position.y =
          item.baseY + Math.sin(elapsed * 0.6 + item.phase) * 0.8;
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);

      starGeo.dispose();
      starMat.dispose();
      shardGeometries.forEach((g) => g.dispose());
      wireMaterials.forEach((m) => m.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none opacity-85"
    />
  );
}
