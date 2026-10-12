"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import type { ImageInfo } from "@/lib/images";
import { cn } from "@/lib/cn";
import { Photo } from "./Photo";

export type PolaroidItem = { image: ImageInfo; alt: string; caption: string; href?: string };

// Final resting spots (top-left corner, % of the stage) and tilt for up to 5 photos.
const spots = [
  { left: 0, top: 6, r: -7 },
  { left: 49, top: 0, r: 5 },
  { left: 5, top: 50, r: 4 },
  { left: 51, top: 45, r: -6 },
  { left: 27, top: 24, r: -2 },
];

/** Hero collage of tilted polaroids that fan out from a pile on load. */
export function PolaroidStack({ items, className }: { items: PolaroidItem[]; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <div className={cn("relative aspect-[1/0.98] w-full", className)}>
      {items.slice(0, spots.length).map((it, i) => {
        const s = spots[i];
        const card = (
          <>
            <div className="relative aspect-[4/3] overflow-hidden bg-ink/10">
              <Photo
                image={it.image}
                alt={it.alt}
                fill
                priority={i < 2}
                sizes="(min-width: 1024px) 300px, 50vw"
                className="object-cover"
              />
            </div>
            <span className="hand-title absolute inset-x-0 bottom-1.5 text-center text-lg text-ink sm:text-xl">{it.caption}</span>
          </>
        );
        return (
          <motion.div
            key={it.image.src}
            className="polaroid absolute w-[49%] pb-9"
            style={{ zIndex: i + 1 }}
            initial={reduce ? false : { left: "26%", top: "24%", rotate: 0, opacity: 0, scale: 0.9 }}
            animate={{ left: `${s.left}%`, top: `${s.top}%`, rotate: s.r, opacity: 1, scale: 1 }}
            whileHover={{ rotate: s.r * -0.4, scale: 1.05, zIndex: 10 }}
            transition={{ type: "spring", stiffness: 120, damping: 16, delay: reduce ? 0 : 0.25 + i * 0.12 }}
          >
            {it.href ? (
              <Link href={it.href} aria-label={`${it.caption}: view project`} className="block">
                {card}
              </Link>
            ) : (
              card
            )}
          </motion.div>
        );
      })}
    </div>
  );
}
