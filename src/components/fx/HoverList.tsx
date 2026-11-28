"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring } from "motion/react";
import type { ImageInfo } from "@/lib/images";
import { cn } from "@/lib/cn";
import { Photo } from "../Photo";

export type HoverRow = {
  href: string;
  title: string;
  /** Small mono text on the left (index, category…). */
  kicker?: string;
  /** Text on the right (count, date…). */
  meta?: string;
  line?: string;
  image: ImageInfo;
  alt: string;
};

/**
 * Big editorial list. Hovering a row floats its photo beside the cursor while
 * the row inverts; touch devices see the photo inline instead.
 */
export function HoverList({ rows, className }: { rows: HoverRow[]; className?: string }) {
  const [active, setActive] = useState<number | null>(null);
  const box = useRef<HTMLUListElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 250, damping: 25 });
  const y = useSpring(my, { stiffness: 250, damping: 25 });

  return (
    <ul
      ref={box}
      className={cn("relative border-t border-line", className)}
      onPointerMove={(e) => {
        const r = box.current!.getBoundingClientRect();
        mx.set(e.clientX - r.left);
        my.set(e.clientY - r.top);
      }}
      onPointerLeave={() => setActive(null)}
    >
      <AnimatePresence>
        {active !== null && (
          <motion.div
            key="float"
            aria-hidden
            className="pointer-events-none absolute left-0 top-0 z-20 hidden w-72 overflow-hidden md:block xl:w-80"
            style={{ x, y, translateX: "-50%", translateY: "-50%" }}
            initial={{ opacity: 0, scale: 0.6, rotate: -8 }}
            animate={{ opacity: 1, scale: 1, rotate: -3 }}
            exit={{ opacity: 0, scale: 0.6, rotate: 6 }}
            transition={{ type: "spring", stiffness: 260, damping: 22 }}
          >
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.div
                key={active}
                initial={{ clipPath: "inset(100% 0 0 0)" }}
                animate={{ clipPath: "inset(0% 0 0 0)" }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="relative aspect-[4/5]"
              >
                <Photo image={rows[active].image} alt="" fill sizes="320px" className="object-cover" />
              </motion.div>
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>

      {rows.map((r, i) => (
        <li key={r.href + r.title} className="border-b border-line">
          <Link
            href={r.href}
            data-cursor="Open"
            onPointerEnter={() => setActive(i)}
            onFocus={() => setActive(i)}
            onBlur={() => setActive(null)}
            className="group relative grid grid-cols-[auto_1fr] items-center gap-x-5 gap-y-3 overflow-hidden py-7 md:grid-cols-[5rem_1fr_auto] md:py-9"
          >
            <span aria-hidden className="absolute inset-0 origin-bottom scale-y-0 bg-hot transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-y-100 group-focus-visible:scale-y-100" />
            <span className="label relative text-bone-soft transition-colors group-hover:text-ink">{r.kicker}</span>
            <span className="relative">
              <span className="display block text-[2.6rem] transition-[font-variation-settings,color,transform] duration-500 group-hover:translate-x-3 group-hover:text-ink group-hover:[font-variation-settings:'wdth'_110] sm:text-6xl lg:text-7xl">
                {r.title}
              </span>
              {r.line && <span className="mt-2 block max-w-xl text-bone-soft transition-colors group-hover:text-ink/75">{r.line}</span>}
            </span>
            {r.meta && (
              <span className="label relative col-span-2 flex items-center gap-3 text-bone transition-colors group-hover:text-ink md:col-span-1">
                {r.meta}
                <span aria-hidden className="text-lg transition-transform duration-500 group-hover:-rotate-45">→</span>
              </span>
            )}
            <span className="relative col-span-2 block aspect-[16/10] overflow-hidden md:hidden">
              <Photo image={r.image} alt={r.alt} fill sizes="100vw" className="object-cover" />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
