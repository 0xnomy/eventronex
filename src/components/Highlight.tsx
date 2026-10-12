"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/cn";

type Props = {
  children: React.ReactNode;
  rotate?: number;
  className?: string;
  /** Render as a heading level for semantic labels. */
  as?: "span" | "h2" | "h3" | "p";
  delay?: number;
};

/** Yellow highlighter "sticker" label: Poppins ExtraBold on a flat #FFED00 swipe. */
export function Highlight({ children, rotate = -2, className, as = "span", delay = 0 }: Props) {
  const Tag = as;
  return (
    <Tag
      className={cn(
        "relative inline-block px-2.5 py-0.5 font-punch font-extrabold leading-tight text-ink",
        className,
      )}
      style={{ transform: `rotate(${rotate}deg)` }}
    >
      <motion.span
        aria-hidden
        className="absolute inset-0 -z-0 origin-left bg-highlight"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, margin: "0px 0px -10% 0px" }}
        transition={{ duration: 0.45, ease: [0.65, 0, 0.35, 1], delay }}
      />
      <span className="relative">{children}</span>
    </Tag>
  );
}
