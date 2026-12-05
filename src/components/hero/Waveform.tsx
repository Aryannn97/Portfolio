"use client";

import { useEffect, useRef } from "react";

/** Animated audio waveform bars that swell around the cursor. */
export function Waveform({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const c = ref.current!;
    const ctx = c.getContext("2d")!;
    let w = 0, h = 0, raf = 0, mx = -1, energy = 0;
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = c.clientWidth; h = c.clientHeight;
      c.width = w * dpr; c.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const onMove = (e: PointerEvent) => {
      const r = c.getBoundingClientRect();
      mx = (e.clientX - r.left) / r.width;
      energy = Math.min(1, energy + 0.15);
    };
    const draw = (time: number) => {
      const t = time / 1000;
      ctx.clearRect(0, 0, w, h);
      const n = Math.floor(w / 6);
      const g = ctx.createLinearGradient(0, 0, w, 0);
      g.addColorStop(0, "rgba(139,92,246,0)");
      g.addColorStop(0.2, "rgba(139,92,246,.85)");
      g.addColorStop(0.8, "rgba(34,211,238,.85)");
      g.addColorStop(1, "rgba(34,211,238,0)");
      ctx.fillStyle = g;
      energy *= 0.985;
      for (let i = 0; i < n; i++) {
        const x = i / n;
        const base = Math.abs(Math.sin(x * 22 + t * 2.2) * Math.sin(x * 7 - t * 1.3)) * 0.55 + Math.abs(Math.sin(x * 51 + t * 4)) * 0.12;
        const near = mx >= 0 ? Math.exp(-Math.pow((x - mx) * 9, 2)) * (0.35 + energy * 0.6) : 0;
        const amp = Math.min(1, base + near) * (h / 2 - 2);
        ctx.fillRect(i * 6, h / 2 - amp, 3, amp * 2 || 1);
      }
      raf = requestAnimationFrame(draw);
    };
    resize();
    raf = requestAnimationFrame(draw);
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return <canvas ref={ref} className={className} aria-hidden="true" />;
}
