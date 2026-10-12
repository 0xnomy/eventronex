"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/cn";

export type BrushColor = "purple" | "pink" | "blue";

const fills: Record<BrushColor, { bg: string; text: string }> = {
  purple: { bg: "var(--brush-purple)", text: "#fff" },
  // White on orchid fails contrast, so pink tags carry ink text.
  pink: { bg: "var(--orchid)", text: "var(--ink)" },
  blue: { bg: "var(--sky)", text: "#fff" },
};

function Spray({ color, className, flip }: { color: string; className: string; flip?: boolean }) {
  return (
    <svg
      viewBox="0 0 40 40"
      aria-hidden
      className={cn("pointer-events-none absolute h-6 w-6 sm:h-7 sm:w-7", className)}
      style={flip ? { transform: "rotate(180deg)" } : undefined}
    >
      <g stroke={color} strokeWidth="3.4" strokeLinecap="round" fill="none">
        <path d="M6 30 L13 34" />
        <path d="M8 21 L15 26" />
        <path d="M14 11 L19 19" />
        <path d="M24 5 L26 15" />
        <path d="M34 3 L33 12" />
      </g>
    </svg>
  );
}

type Props = {
  children: React.ReactNode;
  color?: BrushColor;
  className?: string;
  as?: "span" | "h1" | "h2" | "h3" | "p";
  rotate?: number;
  animate?: boolean;
  delay?: number;
};

/** Painted brush-stroke name tag with spray marks, used to label projects. */
export function BrushTag({
  children,
  color = "purple",
  className,
  as = "span",
  rotate = -2,
  animate = true,
  delay = 0,
}: Props) {
  const { bg, text } = fills[color];
  const Tag = motion[as];
  return (
    <Tag
      className={cn("relative inline-block px-6 py-2 font-hand leading-tight sm:px-8", className)}
      style={{ color: text, rotate }}
      initial={animate ? { scale: 0.6, opacity: 0 } : false}
      whileInView={animate ? { scale: 1, opacity: 1 } : undefined}
      viewport={{ once: true }}
      transition={{ type: "spring", stiffness: 380, damping: 14, delay }}
    >
      <svg
        viewBox="0 0 400 100"
        preserveAspectRatio="none"
        aria-hidden
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        <path
          fill={bg}
          d="M20 26 C 52 9 120 15 200 11 C 282 7 352 5 382 19 C 400 31 398 68 382 82 C 344 97 254 90 190 93 C 120 96 52 99 22 85 C 3 75 1 41 20 26 Z"
        />
        <path fill={bg} opacity="0.55" d="M30 88 C 90 97 170 95 250 93 C 300 92 340 93 360 89 C 330 99 120 101 30 88 Z" />
      </svg>
      <Spray color={bg} className="-left-3 -top-3" />
      <Spray color={bg} className="-bottom-3 -right-3" flip />
      <span className="relative">{children}</span>
    </Tag>
  );
}
