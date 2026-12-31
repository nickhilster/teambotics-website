"use client";

import { useEffect, useState } from "react";
import styles from "./page.module.css";

const EMOJIS = ["✦", "🧭", "🔎", "📝", "🌱", "✨", "🤖"];
const COOLDOWN_MS = 950;
const MIN_DISTANCE_PX = 110;
const LIFETIME_MS = 1200;

type Spark = { id: number; x: number; y: number; emoji: string };

export function CursorEmojis() {
  const [sparks, setSparks] = useState<Spark[]>([]);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const finePointer = window.matchMedia("(pointer: fine)");
    let lastTime = 0;
    let lastX = -Infinity;
    let lastY = -Infinity;
    let nextId = 0;
    const timers = new Set<ReturnType<typeof setTimeout>>();

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || reducedMotion.matches || !finePointer.matches) return;
      const now = performance.now();
      if (now - lastTime < COOLDOWN_MS || Math.hypot(event.clientX - lastX, event.clientY - lastY) < MIN_DISTANCE_PX) return;
      lastTime = now;
      lastX = event.clientX;
      lastY = event.clientY;
      const id = ++nextId;
      const emoji = EMOJIS[Math.floor(Math.random() * EMOJIS.length)];
      setSparks((current) => [...current.slice(-4), { id, x: event.clientX, y: event.clientY, emoji }]);
      const timer = setTimeout(() => {
        setSparks((current) => current.filter((spark) => spark.id !== id));
        timers.delete(timer);
      }, LIFETIME_MS);
      timers.add(timer);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      for (const timer of timers) clearTimeout(timer);
    };
  }, []);

  return <div className={styles.sparkLayer} aria-hidden="true">{sparks.map((spark) => (
    <span key={spark.id} className={styles.spark} style={{ left: spark.x, top: spark.y }}>{spark.emoji}</span>
  ))}</div>;
}
