"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/cn";

export type Reel = { src: string; poster: string; label: string };

/**
 * One vertical reel. Loads nothing until it's near the viewport, plays muted
 * only while visible (saves battery/data on phones), tap to toggle sound.
 */
function ReelCard({ r, i, className }: { r: Reel; i: number; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);
  const [near, setNear] = useState(false);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setNear(true);
          if (!reduce) v.play().catch(() => {});
        } else {
          v.pause();
        }
      },
      { rootMargin: "120px 0px", threshold: 0.35 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);

  return (
    <motion.figure
      className={cn("group relative shrink-0 snap-start overflow-hidden rounded-[1.5rem] bg-ink-3", className)}
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: (i % 4) * 0.08 }}
    >
      <video
        ref={ref}
        className="aspect-[9/16] h-full w-full object-cover"
        poster={r.poster}
        src={near ? r.src : undefined}
        preload="none"
        muted={muted}
        loop
        playsInline
        aria-label={r.label}
      />
      <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/85 to-transparent p-4 pt-12">
        <span className="label text-bone">{r.label}</span>
      </figcaption>
      <button
        type="button"
        onClick={() => {
          const v = ref.current;
          setMuted((m) => !m);
          if (v?.paused) v.play().catch(() => {});
        }}
        aria-label={muted ? `Unmute: ${r.label}` : `Mute: ${r.label}`}
        aria-pressed={!muted}
        className="label absolute right-3 top-3 flex h-11 items-center gap-1.5 rounded-full bg-ink/70 px-3 text-bone backdrop-blur"
      >
        {muted ? "Sound off" : "Sound on"}
      </button>
    </motion.figure>
  );
}

/** Swipeable row of reels on phones, a neat grid on desktop. */
export function VideoReels({ reels, className }: { reels: Reel[]; className?: string }) {
  return (
    <div
      className={cn(
        "no-scrollbar -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain px-5 pb-2 sm:-mx-8 sm:px-8 lg:mx-0 lg:grid lg:grid-cols-5 lg:overflow-visible lg:px-0",
        className,
      )}
    >
      {reels.map((r, i) => (
        <ReelCard key={r.src} r={r} i={i} className="w-[62vw] scroll-ml-5 sm:w-64 lg:w-auto" />
      ))}
    </div>
  );
}
