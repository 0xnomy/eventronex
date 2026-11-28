"use client";

import { useCallback, useId, useRef, useState } from "react";
import { motion } from "motion/react";
import type { ImageInfo } from "@/lib/images";
import { cn } from "@/lib/cn";
import { Photo } from "./Photo";

type Props = {
  vision: ImageInfo;
  execution: ImageInfo;
  visionAlt: string;
  executionAlt: string;
  caption?: string;
  className?: string;
  aspect?: string;
  sizes?: string;
};

function Sticker({ children, rotate, className }: { children: React.ReactNode; rotate: number; className?: string }) {
  return (
    <span
      className={cn("label pointer-events-none absolute z-10 rounded-full bg-ink/80 px-3 py-1.5 text-bone backdrop-blur", className)}
      style={{ rotate: `${rotate}deg` }}
    >
      {children}
    </span>
  );
}

/**
 * Before/after compare slider: the 3D "Vision" render on the left, the real
 * "Execution" photo on the right. Drag, click, or use arrow keys.
 */
export function VisionExecution({
  vision,
  execution,
  visionAlt,
  executionAlt,
  caption,
  className,
  aspect = "aspect-[16/10]",
  sizes = "(min-width: 1280px) 1200px, 100vw",
}: Props) {
  const [pos, setPos] = useState(50);
  const [dragging, setDragging] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const id = useId();

  const fromClientX = useCallback((x: number) => {
    const r = box.current?.getBoundingClientRect();
    if (!r) return;
    setPos(Math.min(100, Math.max(0, ((x - r.left) / r.width) * 100)));
  }, []);

  return (
    <figure className={cn("w-full", className)}>
      <motion.div
        ref={box}
        className={cn(
          "relative select-none overflow-hidden rounded-[1.25rem] border border-line",
          dragging ? "cursor-grabbing" : "cursor-ew-resize",
        )}
        initial={{ clipPath: "inset(12% 12% 12% 12% round 2rem)" }}
        whileInView={{ clipPath: "inset(0% 0% 0% 0% round 1.25rem)" }}
        viewport={{ once: true, margin: "0px 0px -15% 0px" }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        data-cursor="Drag"
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          setDragging(true);
          fromClientX(e.clientX);
        }}
        onPointerMove={(e) => dragging && fromClientX(e.clientX)}
        onPointerUp={() => setDragging(false)}
        onPointerCancel={() => setDragging(false)}
        style={{ touchAction: "pan-y" }}
      >
        <div className={cn("relative overflow-hidden bg-ink/10", aspect)}>
          {/* Execution (right / underneath) */}
          <Photo image={execution} alt={executionAlt} fill sizes={sizes} className="object-cover" />
          {/* Vision (left / clipped on top) */}
          <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
            <Photo image={vision} alt={visionAlt} fill sizes={sizes} className="object-cover" />
          </div>

          <Sticker rotate={-3} className="left-3 top-3">Vision</Sticker>
          <Sticker rotate={2} className="right-3 top-3">Execution</Sticker>

          {/* Handle */}
          <div aria-hidden className="pointer-events-none absolute inset-y-0 z-10 w-0" style={{ left: `${pos}%` }}>
            <div className="absolute inset-y-0 -left-px w-0.5 bg-hot shadow-[0_0_20px_rgba(255,90,31,.9)]" />
            <div className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-hot text-ink shadow-lg">
              <svg viewBox="0 0 32 32" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 9 L5 16 L12 23 M20 9 L27 16 L20 23" />
              </svg>
            </div>
          </div>

          {/* Accessible control: visually hidden range input on top for keyboard + screen readers */}
          <label htmlFor={id} className="sr-only">
            Compare the 3D vision with the finished execution
          </label>
          <input
            id={id}
            type="range"
            min={0}
            max={100}
            step={1}
            value={Math.round(pos)}
            onChange={(e) => setPos(Number(e.target.value))}
            aria-valuetext={`${Math.round(pos)}% vision`}
            className="peer absolute inset-0 z-20 h-full w-full cursor-ew-resize opacity-0"
            style={{ pointerEvents: "none" }}
          />
          <span aria-hidden className="pointer-events-none absolute inset-0 z-20 hidden ring-4 ring-inset ring-hot peer-focus-visible:block" />
        </div>
      </motion.div>
      {caption && <figcaption className="label mt-4 text-center text-bone-soft">{caption}</figcaption>}
    </figure>
  );
}
