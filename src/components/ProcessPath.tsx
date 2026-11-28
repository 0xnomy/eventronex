"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import type { Step } from "@/content/process";
import { cn } from "@/lib/cn";

type Pt = { x: number; y: number };

const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

/** Smooth hand-drawn-ish curve through the dot centres. */
function curveThrough(pts: Pt[], axis: "x" | "y") {
  if (!pts.length) return "";
  let d = `M${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
  for (let i = 1; i < pts.length; i++) {
    const a = pts[i - 1];
    const b = pts[i];
    if (axis === "y") {
      const dy = (b.y - a.y) * 0.55;
      d += ` C${a.x.toFixed(1)} ${(a.y + dy).toFixed(1)} ${b.x.toFixed(1)} ${(b.y - dy).toFixed(1)} ${b.x.toFixed(1)} ${b.y.toFixed(1)}`;
    } else {
      const dx = (b.x - a.x) * 0.55;
      d += ` C${(a.x + dx).toFixed(1)} ${a.y.toFixed(1)} ${(b.x - dx).toFixed(1)} ${b.y.toFixed(1)} ${b.x.toFixed(1)} ${b.y.toFixed(1)}`;
    }
  }
  return d;
}

type Props = {
  steps: Step[];
  /** "full": scroll-driven, one step per row. "compact": draws in once, zig-zags sideways on desktop. */
  variant?: "full" | "compact";
  className?: string;
};

export function ProcessPath({ steps, variant = "full", className }: Props) {
  const reduce = useReducedMotion();
  const wrap = useRef<HTMLDivElement>(null);
  const dots = useRef<(HTMLSpanElement | null)[]>([]);
  const [size, setSize] = useState({ w: 0, h: 0 });
  const [pts, setPts] = useState<Pt[]>([]);
  const [lit, setLit] = useState(reduce ? steps.length : 0);
  const compact = variant === "compact";
  const axis: "x" | "y" = size.w > size.h ? "x" : "y";

  // Measure dot centres relative to the wrapper.
  useIsoLayoutEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const measure = () => {
      const r = el.getBoundingClientRect();
      setSize({ w: r.width, h: r.height });
      setPts(
        dots.current.filter(Boolean).map((d) => {
          const b = d!.getBoundingClientRect();
          return { x: b.left + b.width / 2 - r.left, y: b.top + b.height / 2 - r.top };
        }),
      );
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Progress 0..1: scroll-driven for "full", time-driven once in view for "compact".
  const { scrollYProgress } = useScroll({ target: wrap, offset: ["start 75%", "end 55%"] });
  const timed = useMotionValue(0);
  const inView = useInView(wrap, { once: true, margin: "0px 0px -20% 0px" });
  useEffect(() => {
    if (compact && inView && !reduce) {
      const c = animate(timed, 1, { duration: 2.6, ease: "easeInOut" });
      return () => c.stop();
    }
  }, [compact, inView, reduce, timed]);

  const raw = compact ? timed : scrollYProgress;
  const smooth = useSpring(raw, { stiffness: 140, damping: 30, restDelta: 0.001 });
  const extent = axis === "y" ? size.h : size.w;
  const reveal = useTransform(smooth, (v) => (reduce ? extent : v * extent + 12));

  useMotionValueEvent(smooth, "change", (v) => {
    if (reduce || !pts.length) return;
    const edge = v * extent + 12;
    setLit(pts.filter((p) => (axis === "y" ? p.y : p.x) <= edge).length);
  });

  const d = curveThrough(pts, axis);
  const clipId = `process-clip-${variant}`;

  return (
    <div ref={wrap} className={cn("relative", className)}>
      {pts.length > 1 && (
        <svg aria-hidden className="pointer-events-none absolute inset-0 h-full w-full overflow-visible" viewBox={`0 0 ${size.w} ${size.h}`}>
          <defs>
            <clipPath id={clipId}>
              {axis === "y" ? (
                <motion.rect x={-50} y={-50} width={size.w + 100} style={{ height: reduce ? size.h + 100 : reveal }} />
              ) : (
                <motion.rect x={-50} y={-50} height={size.h + 100} style={{ width: reduce ? size.w + 100 : reveal }} />
              )}
            </clipPath>
          </defs>
          <path d={d} fill="none" stroke="var(--bone)" strokeOpacity="0.22" strokeWidth="1.5" strokeDasharray="3 8" strokeLinecap="round" />
          <path d={d} fill="none" stroke="var(--hot)" strokeWidth="3" strokeLinecap="round" clipPath={`url(#${clipId})`} style={{ filter: "drop-shadow(0 0 8px rgba(255,90,31,.7))" }} />
        </svg>
      )}

      <ol
        className={cn(
          "relative",
          compact
            ? "grid grid-cols-1 gap-y-6 lg:grid-cols-11 lg:gap-x-2"
            : "space-y-10 md:space-y-2",
        )}
      >
        {steps.map((s, i) => {
          const on = i < lit || !!reduce;
          const left = i % 2 === 0;
          return (
            <li
              key={s.n}
              className={cn(
                "relative flex",
                compact
                  ? cn(
                      "items-center gap-4 lg:flex-col lg:items-center lg:gap-3 lg:text-center",
                      left ? "pl-0" : "pl-10 lg:pl-0",
                      !left && "lg:pt-28",
                    )
                  : cn(
                      "items-start gap-5 md:w-1/2",
                      left ? "pl-0 md:mr-auto md:flex-row-reverse md:pr-12 md:text-right" : "pl-10 md:ml-auto md:pl-12",
                    ),
              )}
            >
              <span
                ref={(el) => {
                  dots.current[i] = el;
                }}
                className={cn(
                  "relative z-10 flex shrink-0 items-center justify-center rounded-full border font-mono font-medium transition-all duration-500",
                  compact ? "h-11 w-11 text-sm" : "h-14 w-14 text-base",
                  on ? "scale-110 border-hot bg-hot text-ink shadow-[0_0_30px_rgba(255,90,31,.55)]" : "scale-90 border-line bg-ink text-bone-soft",
                )}
              >
                {s.n}
              </span>
              <div
                className={cn(
                  "transition-all duration-700",
                  compact ? "lg:max-w-[7.5rem]" : "max-w-md pt-1",
                  on ? "translate-y-0 opacity-100" : "translate-y-3 opacity-35",
                )}
              >
                <h3 className={cn("display", compact ? "text-xl leading-none" : "text-3xl sm:text-4xl")}>{s.title}</h3>
                {!compact && <p className="mt-2 text-lg text-bone-soft">{s.line}</p>}
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
