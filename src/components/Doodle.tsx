"use client";

import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/cn";

type Shape = { viewBox: string; paths: string[]; fill?: boolean };

const shapes = {
  underline: {
    viewBox: "0 0 300 34",
    paths: [
      "M4 20 C 36 8 66 30 104 18 S 152 6 166 15 C 175 22 164 30 160 21 C 156 11 186 9 218 19 S 272 27 296 12",
    ],
  },
  underlineLong: {
    viewBox: "0 0 600 34",
    paths: [
      "M4 20 C 60 6 110 30 170 18 S 260 6 284 15 C 296 22 282 31 277 21 C 272 11 312 9 360 19 S 470 27 520 14 S 580 10 596 16",
    ],
  },
  arrow: {
    viewBox: "0 0 160 64",
    paths: ["M6 48 C 46 14 98 8 146 24", "M126 9 L148 24 L130 42"],
  },
  curlyArrow: {
    viewBox: "0 0 130 84",
    paths: [
      "M6 22 C 28 2 52 28 40 42 C 28 54 18 30 44 28 C 72 26 84 60 116 62",
      "M100 48 L117 62 L100 74",
    ],
  },
  arrowDown: {
    viewBox: "0 0 60 120",
    paths: ["M30 6 C 8 34 50 52 28 82 C 22 92 26 102 30 110", "M16 96 L30 112 L44 96"],
  },
  burst: {
    viewBox: "0 0 100 100",
    paths: ["M50 6 L50 24", "M18 16 L30 32", "M82 16 L70 32", "M6 48 L24 50", "M94 48 L76 50"],
  },
  triangles: {
    viewBox: "0 0 90 110",
    paths: ["M10 10 L38 18 L18 38 Z", "M62 48 L80 42 L74 62 Z", "M18 74 L48 70 L40 98 Z"],
  },
  star: {
    viewBox: "0 0 100 100",
    paths: ["M50 8 L61 38 L93 39 L67 58 L77 90 L50 71 L23 90 L33 58 L7 39 L39 38 Z"],
  },
  heart: {
    viewBox: "0 0 100 100",
    paths: [
      "M50 86 C 20 64 4 44 14 26 C 22 12 42 12 50 30 C 58 12 78 12 86 26 C 96 44 80 64 50 86 Z",
      "M62 26 C 70 24 76 30 76 38",
    ],
  },
  tick: { viewBox: "0 0 52 48", paths: ["M6 26 L20 40 L46 8"] },
  circle: {
    viewBox: "0 0 220 70",
    paths: ["M18 34 C 12 12 96 4 160 9 C 214 14 214 52 160 60 C 96 68 14 62 12 38 C 11 26 40 18 70 16"],
  },
  sparkle: {
    viewBox: "0 0 60 60",
    paths: ["M30 4 C 32 22 38 28 56 30 C 38 32 32 38 30 56 C 28 38 22 32 4 30 C 22 28 28 22 30 4 Z"],
  },
  squiggle: {
    viewBox: "0 0 40 140",
    paths: ["M20 4 C 4 18 36 30 20 44 C 4 58 36 70 20 84 C 4 98 36 110 20 124 C 14 130 18 134 20 136"],
  },
} satisfies Record<string, Shape>;

export type DoodleName = keyof typeof shapes;

type Props = {
  name: DoodleName;
  className?: string;
  color?: string;
  strokeWidth?: number;
  delay?: number;
  duration?: number;
  /** Draw when scrolled into view (default) or immediately on mount. */
  trigger?: "inView" | "mount";
  title?: string;
};

/** Hand-drawn doodle that draws itself in (stroke-dashoffset via pathLength). */
export function Doodle({
  name,
  className,
  color = "currentColor",
  strokeWidth = 3,
  delay = 0,
  duration = 0.9,
  trigger = "inView",
  title,
}: Props) {
  const reduce = useReducedMotion();
  const shape: Shape = shapes[name];
  const each = duration / Math.max(1, shape.paths.length);

  return (
    <svg
      viewBox={shape.viewBox}
      fill="none"
      className={cn("pointer-events-none overflow-visible", className)}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      {shape.paths.map((d, i) => {
        const anim = { pathLength: 1, opacity: 1 };
        return (
          <motion.path
            key={i}
            d={d}
            stroke={color}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={reduce ? false : { pathLength: 0, opacity: 0 }}
            animate={!reduce && trigger === "mount" ? anim : undefined}
            whileInView={!reduce && trigger === "inView" ? anim : undefined}
            viewport={{ once: true, margin: "0px 0px -8% 0px" }}
            transition={{
              pathLength: { duration: each, delay: delay + i * each * 0.9, ease: "easeInOut" },
              opacity: { duration: 0.01, delay: delay + i * each * 0.9 },
            }}
          />
        );
      })}
    </svg>
  );
}
