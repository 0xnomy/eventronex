"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";
import { useMedia } from "@/lib/use-media";

type State = { hover: boolean; label: string | null };

const INTERACTIVE = "a, button, [role=button], label, select, input, textarea, summary, [data-cursor]";

/**
 * Custom cursor: a small difference-blended dot that swells over anything
 * interactive and turns into a labelled orange bubble over [data-cursor="Label"].
 * Fine pointers only; touch devices keep the native behaviour.
 */
export function Cursor() {
  const fine = useMedia("(hover: hover) and (pointer: fine)");
  const reduce = useMedia("(prefers-reduced-motion: reduce)");
  const enabled = fine && !reduce;
  const x = useMotionValue(-200);
  const y = useMotionValue(-200);
  const sx = useSpring(x, { stiffness: 600, damping: 45, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 600, damping: 45, mass: 0.4 });
  const [s, setS] = useState<State>({ hover: false, label: null });
  const [down, setDown] = useState(false);

  useEffect(() => {
    if (!enabled) return;
    const root = document.documentElement;
    root.classList.add("has-cursor");
    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };
    const over = (e: PointerEvent) => {
      const t = e.target as Element | null;
      const el = t?.closest?.(INTERACTIVE) as HTMLElement | null;
      const label = el?.closest<HTMLElement>("[data-cursor]")?.dataset.cursor || null;
      const hover = !!el;
      setS((p) => (p.hover === hover && p.label === label ? p : { hover, label }));
    };
    const dn = () => setDown(true);
    const up = () => setDown(false);
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerover", over, { passive: true });
    window.addEventListener("pointerdown", dn);
    window.addEventListener("pointerup", up);
    return () => {
      root.classList.remove("has-cursor");
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerover", over);
      window.removeEventListener("pointerdown", dn);
      window.removeEventListener("pointerup", up);
    };
  }, [enabled, x, y]);

  if (!enabled) return null;

  const size = s.label ? 104 : s.hover ? 56 : 14;
  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[100]"
      style={{ x: sx, y: sy, mixBlendMode: s.label ? "normal" : "difference" }}
    >
      <motion.div
        className="flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full"
        animate={{
          width: size,
          height: size,
          scale: down ? 0.8 : 1,
          backgroundColor: s.label ? "#ff5a1f" : "#f1ede4",
        }}
        transition={{ type: "spring", stiffness: 400, damping: 28 }}
      >
        {s.label && (
          <motion.span
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            className="label text-center text-[0.68rem] font-medium leading-tight text-ink"
          >
            {s.label}
          </motion.span>
        )}
      </motion.div>
    </motion.div>
  );
}
