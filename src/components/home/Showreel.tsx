"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { SplitText } from "../fx/SplitText";
import { Scramble } from "../fx/Scramble";

/** The showreel frame grows from a postage stamp to full-bleed as you scroll into it. */
export function Showreel() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center center"] });
  // Transform-only (GPU composited): no per-frame clip-path repaints.
  const scale = useTransform(scrollYProgress, [0, 1], [0.6, 1]);
  const titleX = useTransform(scrollYProgress, [0, 1], ["-12%", "0%"]);

  return (
    <section ref={ref} aria-labelledby="showreel-title" className="relative overflow-hidden py-24 md:py-32">
      <div className="shell">
        <div className="mb-10 flex items-center gap-3 text-bone-soft">
          <span className="h-2 w-2 animate-pulse rounded-full bg-hot" />
          <Scramble text="Watch us in action" />
        </div>
        <motion.div style={{ x: titleX }}>
          <SplitText
            id="showreel-title"
            text="The *magic* behind the madness"
            className="display text-[3rem] sm:text-7xl lg:text-[8.5rem]"
          />
        </motion.div>
        <motion.div className="relative mt-12 aspect-video overflow-hidden rounded-[1.25rem] bg-ink-3" style={{ scale }}>
          <iframe
            src="https://www.youtube-nocookie.com/embed/7TsNsXE62yA"
            title="EventroneX showreel"
            className="absolute inset-0 h-full w-full"
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        </motion.div>
      </div>
    </section>
  );
}
