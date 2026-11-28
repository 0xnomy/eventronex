"use client";

import { useEffect, useRef } from "react";

type P = { x: number; y: number; vx: number; vy: number; life: number; size: number; hue: string };

const COLORS = ["#ff5a1f", "#f1ede4", "#a98bff"];

/**
 * A tiny confetti-spark trail behind the mouse, drawn on one canvas (cheap:
 * no DOM nodes, and the loop sleeps when there's nothing to draw).
 * Mouse only; does nothing on touch or with reduced motion.
 */
export function SparkTrail({ children, className }: { children: React.ReactNode; className?: string }) {
  const wrap = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = wrap.current;
    const cv = canvas.current;
    if (!el || !cv) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;
    const ctx = cv.getContext("2d");
    if (!ctx) return;

    const parts: P[] = [];
    let raf = 0;
    let running = false;
    let last: { x: number; y: number } | null = null;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      const r = el.getBoundingClientRect();
      cv.width = r.width * dpr;
      cv.height = r.height * dpr;
      cv.style.width = `${r.width}px`;
      cv.style.height = `${r.height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(el);

    const tick = () => {
      const r = el.getBoundingClientRect();
      ctx.clearRect(0, 0, r.width, r.height);
      for (let i = parts.length - 1; i >= 0; i--) {
        const p = parts[i];
        p.life -= 0.022;
        if (p.life <= 0) {
          parts.splice(i, 1);
          continue;
        }
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.03;
        ctx.globalAlpha = p.life;
        ctx.fillStyle = p.hue;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * p.life, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      if (parts.length) raf = requestAnimationFrame(tick);
      else running = false;
    };

    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const r = el.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      const dist = last ? Math.hypot(x - last.x, y - last.y) : 0;
      last = { x, y };
      const n = Math.min(3, 1 + Math.floor(dist / 18));
      for (let i = 0; i < n && parts.length < 90; i++) {
        parts.push({
          x,
          y,
          vx: (Math.random() - 0.5) * 1.4,
          vy: (Math.random() - 0.7) * 1.4,
          life: 1,
          size: 1.2 + Math.random() * 2.2,
          hue: COLORS[(Math.random() * COLORS.length) | 0],
        });
      }
      if (!running) {
        running = true;
        raf = requestAnimationFrame(tick);
      }
    };
    const leave = () => (last = null);

    el.addEventListener("pointermove", move, { passive: true });
    el.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <div ref={wrap} className={className}>
      <canvas ref={canvas} aria-hidden className="pointer-events-none absolute inset-0 z-0" />
      {children}
    </div>
  );
}
