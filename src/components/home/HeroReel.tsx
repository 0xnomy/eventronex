"use client";

import Link from "next/link";
import { useEffect, useState, useSyncExternalStore } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { ImageInfo } from "@/lib/images";
import { intro } from "@/lib/intro";
import { Photo } from "../Photo";

export type ReelItem = { image: ImageInfo; alt: string; caption: string; href: string };

/** Auto-cycling photo card with a hard wipe between shots and a progress tick per slide. */
export function HeroReel({ items, aspect = "aspect-[4/5]" }: { items: ReelItem[]; aspect?: string }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const ready = useSyncExternalStore(intro.subscribe, intro.get, intro.server);

  useEffect(() => {
    if (paused || !ready) return;
    const t = setInterval(() => setI((n) => (n + 1) % items.length), 2600);
    return () => clearInterval(t);
  }, [paused, ready, items.length]);

  const it = items[i];
  return (
    <motion.div
      className="relative w-full"
      initial={{ opacity: 0, rotate: 8, y: 80 }}
      animate={ready ? { opacity: 1, rotate: 3, y: 0 } : undefined}
      transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1], delay: 0.5 }}
      onPointerEnter={(e) => e.pointerType === "mouse" && setPaused(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setPaused(false)}
    >
      <Link href={it.href} data-cursor="View" className="group block">
        <div className={`relative ${aspect} overflow-hidden rounded-[1.5rem] bg-ink-3`}>
          <AnimatePresence initial={false}>
            <motion.div
              key={it.href}
              className="absolute inset-0"
              initial={{ clipPath: "inset(0 0 100% 0)", scale: 1.25 }}
              animate={{ clipPath: "inset(0 0 0% 0)", scale: 1 }}
              exit={{ opacity: 0.6 }}
              transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
            >
              <Photo image={it.image} alt={it.alt} fill priority={i === 0} sizes="(min-width: 1024px) 30vw, 80vw" className="object-cover" />
            </motion.div>
          </AnimatePresence>
          <div className="absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-ink/85 to-transparent p-5 pt-16">
            <AnimatePresence mode="wait">
              <motion.p
                key={it.caption}
                className="display text-3xl text-bone"
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -30, opacity: 0 }}
                transition={{ duration: 0.4 }}
              >
                {it.caption}
              </motion.p>
            </AnimatePresence>
            <span className="label text-bone/70">
              {String(i + 1).padStart(2, "0")}/{String(items.length).padStart(2, "0")}
            </span>
          </div>
        </div>
      </Link>
      <div className="mt-3 flex gap-1.5" aria-hidden>
        {items.map((x, n) => (
          <span key={x.href} className="h-0.5 flex-1 overflow-hidden bg-line">
            {n === i && (
              <motion.span
                key={`${i}-${paused}`}
                className="block h-full bg-hot"
                initial={{ width: "0%" }}
                animate={{ width: paused ? "0%" : "100%" }}
                transition={{ duration: 2.6, ease: "linear" }}
              />
            )}
            {n < i && <span className="block h-full w-full bg-bone/50" />}
          </span>
        ))}
      </div>
    </motion.div>
  );
}
