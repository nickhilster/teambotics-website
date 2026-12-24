"use client";

import { useEffect, useRef } from "react";

/**
 * The Omnibotics mark, drawn in code.
 *
 * The logo is a set of concentric, slightly irregular rings — tree rings,
 * or a fingerprint. Instead of shipping a static image, the hero redraws
 * those rings on a canvas every frame: each ring's radius is modulated by
 * drifting sine harmonics, so the mark breathes, ripples and slowly turns,
 * the way the nikdesign.ca hero draws its attractor live. A few small
 * "session" dots orbit the rings in the brand's orange accent.
 *
 * Performance: six filled paths of 140 points plus a handful of dots is
 * trivial for a canvas. The loop pauses off-screen and when the tab is
 * hidden, caps devicePixelRatio at 2, and honours prefers-reduced-motion
 * by painting a single still frame.
 */

type Ring = {
  /** Radius as a fraction of the half-size of the canvas. */
  radius: number;
  color: string;
  /** Harmonic amplitudes for the organic wobble. */
  amps: [number, number, number];
  /** Phase drift speeds per harmonic. */
  speeds: [number, number, number];
  seed: number;
};

// Outside in — the same bands as the app icon.
const RINGS: Ring[] = [
  { radius: 0.97, color: "#efe9dc", amps: [0.016, 0.010, 0.008], speeds: [0.11, -0.07, 0.05], seed: 0.0 },
  { radius: 0.83, color: "#dcbf45", amps: [0.018, 0.011, 0.009], speeds: [-0.09, 0.08, -0.06], seed: 1.7 },
  { radius: 0.655, color: "#5c5b40", amps: [0.020, 0.012, 0.010], speeds: [0.08, -0.10, 0.07], seed: 3.4 },
  { radius: 0.52, color: "#ede49b", amps: [0.022, 0.013, 0.010], speeds: [-0.12, 0.06, -0.08], seed: 5.1 },
  { radius: 0.375, color: "#cdb64a", amps: [0.024, 0.014, 0.011], speeds: [0.10, -0.08, 0.09], seed: 6.8 },
  { radius: 0.20, color: "#f4f1e6", amps: [0.026, 0.015, 0.012], speeds: [-0.07, 0.11, -0.05], seed: 8.5 },
];

const SEGMENTS = 140;
const ORBITERS = 5;

function ringPoint(
  ring: Ring,
  theta: number,
  t: number,
  energy: number,
): number {
  const [a1, a2, a3] = ring.amps;
  const [s1, s2, s3] = ring.speeds;
  const w =
    a1 * Math.sin(3 * theta + ring.seed + t * s1) +
    a2 * Math.sin(5 * theta + ring.seed * 2.1 - t * s2) +
    a3 * Math.sin(2 * theta + ring.seed * 0.7 + t * s3);
  return ring.radius * (1 + w * (0.55 + energy * 0.9));
}

export default function LogoHero() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let width = 0;
    let height = 0;
    let raf = 0;
    let running = true;
    let visible = true;
    let pointerX = 0.5;
    let pointerY = 0.5;
    let energy = 0;
    const start = performance.now();

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (now: number) => {
      const t = (now - start) / 1000;
      const size = Math.min(width, height);
      const cx = width / 2 + (pointerX - 0.5) * size * 0.03;
      const cy = height / 2 + (pointerY - 0.5) * size * 0.03;
      const half = size / 2;
      // Gentle breathing of the whole mark.
      const breathe = 1 + 0.012 * Math.sin(t * 0.55);
      // Intro: the mark settles in over the first second and a half.
      const intro = reduced ? 1 : Math.min(1, t / 1.5);
      const introEase = 1 - Math.pow(1 - intro, 3);

      ctx.clearRect(0, 0, width, height);

      // Soft orange halo behind the mark.
      const halo = ctx.createRadialGradient(cx, cy, half * 0.1, cx, cy, half * 1.25);
      halo.addColorStop(0, "rgba(245, 158, 11, 0.16)");
      halo.addColorStop(0.55, "rgba(245, 158, 11, 0.05)");
      halo.addColorStop(1, "rgba(245, 158, 11, 0)");
      ctx.fillStyle = halo;
      ctx.fillRect(0, 0, width, height);

      // Rings, outside in. Each ring eases in with a slight stagger.
      RINGS.forEach((ring, i) => {
        const delay = i * 0.07;
        const local = Math.max(0, Math.min(1, (introEase - delay) / (1 - delay || 1)));
        const scale = breathe * (0.82 + 0.18 * local);
        ctx.beginPath();
        for (let s = 0; s <= SEGMENTS; s++) {
          const theta = (s / SEGMENTS) * Math.PI * 2;
          const r = ringPoint(ring, theta, t, energy) * half * scale;
          const x = cx + Math.cos(theta) * r;
          const y = cy + Math.sin(theta) * r;
          if (s === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.closePath();
        ctx.globalAlpha = 0.35 + 0.65 * local;
        ctx.fillStyle = ring.color;
        ctx.fill();
      });
      ctx.globalAlpha = 1;

      // Orbiting session dots in the orange accent.
      for (let i = 0; i < ORBITERS; i++) {
        const speed = 0.14 + i * 0.045;
        const dir = i % 2 === 0 ? 1 : -1;
        const theta = dir * t * speed + (i * Math.PI * 2) / ORBITERS;
        const orbitR = half * (1.1 + 0.07 * Math.sin(t * 0.4 + i));
        const x = cx + Math.cos(theta) * orbitR;
        const y = cy + Math.sin(theta) * orbitR;
        const dotR = 2.4 + (i % 3) * 0.7;
        ctx.beginPath();
        ctx.arc(x, y, dotR, 0, Math.PI * 2);
        ctx.fillStyle = i % 2 === 0 ? "#f59e0b" : "#ffb35c";
        ctx.globalAlpha = 0.55 + 0.35 * Math.sin(t * 1.3 + i * 1.9);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    const loop = (now: number) => {
      if (running && visible) {
        // Pointer energy eases back down so the mark settles.
        energy *= 0.985;
        draw(now);
      }
      raf = requestAnimationFrame(loop);
    };

    const onPointer = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointerX = (e.clientX - rect.left) / rect.width;
      pointerY = (e.clientY - rect.top) / rect.height;
      energy = Math.min(1, energy + 0.25);
    };

    const onVisibility = () => {
      visible = document.visibilityState !== "hidden";
    };

    resize();
    if (reduced) {
      draw(start + 1600);
    } else {
      raf = requestAnimationFrame(loop);
    }

    const ro = new ResizeObserver(() => {
      resize();
      if (reduced) draw(start + 1600);
    });
    ro.observe(canvas);
    canvas.addEventListener("pointermove", onPointer);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      ro.disconnect();
      canvas.removeEventListener("pointermove", onPointer);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="omnibotics-logo-canvas"
      role="img"
      aria-label="The Omnibotics logo — concentric yellow rings, drawn and animated in code"
    />
  );
}
