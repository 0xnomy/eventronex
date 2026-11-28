"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useInView } from "motion/react";
import { cn } from "@/lib/cn";

const GLYPHS = "!<>-_\\/[]{}—=+*^?#ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

/**
 * Mono label that decodes from random glyphs when it scrolls into view and
 * again on hover. The real text is always in the accessibility tree.
 */
export function Scramble({
  text,
  className,
  hover = true,
  as: Tag = "span",
}: {
  text: string;
  className?: string;
  hover?: boolean;
  as?: "span" | "p" | "div";
}) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true });
  const [out, setOut] = useState(text);
  const raf = useRef(0);

  const run = useCallback(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    cancelAnimationFrame(raf.current);
    const total = 22;
    let f = 0;
    const tick = () => {
      f++;
      const p = f / total;
      setOut(
        text
          .split("")
          .map((ch, i) => (ch === " " || i / text.length < p ? ch : GLYPHS[(Math.random() * GLYPHS.length) | 0]))
          .join(""),
      );
      if (f < total) raf.current = requestAnimationFrame(tick);
      else setOut(text);
    };
    raf.current = requestAnimationFrame(tick);
  }, [text]);

  useEffect(() => {
    if (!inView) return;
    const t = setTimeout(run, 0);
    return () => {
      clearTimeout(t);
      cancelAnimationFrame(raf.current);
    };
  }, [inView, run]);

  return (
    <Tag
      ref={ref as never}
      className={cn("label inline-block", className)}
      onPointerEnter={hover ? run : undefined}
      aria-label={text}
    >
      <span aria-hidden>{out}</span>
    </Tag>
  );
}
