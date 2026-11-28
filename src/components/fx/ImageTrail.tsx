"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { ImageInfo } from "@/lib/images";
import { Photo } from "../Photo";

type Drop = { id: number; x: number; y: number; img: number; r: number };

/**
 * Drag the mouse across the area and event photos spill out behind the
 * cursor, then fade. Pointer-fine devices only; children render on top.
 */
export function ImageTrail({
  images,
  children,
  className,
  gap = 110,
}: {
  images: { image: ImageInfo; alt: string }[];
  children: React.ReactNode;
  className?: string;
  gap?: number;
}) {
  const [drops, setDrops] = useState<Drop[]>([]);
  const last = useRef<{ x: number; y: number } | null>(null);
  const seq = useRef(0);

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || !images.length) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    const l = last.current;
    if (l && Math.hypot(x - l.x, y - l.y) < gap) return;
    last.current = { x, y };
    const id = seq.current++;
    setDrops((d) => [...d.slice(-6), { id, x, y, img: id % images.length, r: ((id * 37) % 18) - 9 }]);
    setTimeout(() => setDrops((d) => d.filter((q) => q.id !== id)), 900);
  };

  return (
    <div className={className} onPointerMove={onMove}>
      <div aria-hidden className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <AnimatePresence>
          {drops.map((d) => {
            const it = images[d.img];
            return (
              <motion.div
                key={d.id}
                className="absolute w-44 overflow-hidden sm:w-56"
                style={{ left: d.x, top: d.y, x: "-50%", y: "-50%", rotate: d.r }}
                initial={{ scale: 0.3, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.6, opacity: 0, y: "-20%", transition: { duration: 0.5 } }}
                transition={{ type: "spring", stiffness: 300, damping: 22 }}
              >
                <Photo image={it.image} alt="" sizes="224px" className="h-auto w-full" />
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
      {children}
    </div>
  );
}
