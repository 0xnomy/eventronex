"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useScroll, useSpring, useTransform } from "motion/react";
import { cn } from "@/lib/cn";
import { useMedia } from "@/lib/use-media";

/**
 * Pins a track and slides it sideways as you scroll down (lg+). On smaller
 * screens it becomes a native swipeable row.
 */
export function HorizontalScroll({
  children,
  className,
  trackClassName,
  header,
}: {
  children: React.ReactNode;
  className?: string;
  trackClassName?: string;
  header?: React.ReactNode;
}) {
  const desktop = useMedia("(min-width: 1024px) and (prefers-reduced-motion: no-preference)");
  const outer = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [dist, setDist] = useState(0);
  const distMV = useMotionValue(0);

  useEffect(() => {
    if (!desktop) return;
    const el = track.current;
    if (!el) return;
    const measure = () => {
      const d = Math.max(0, el.scrollWidth - window.innerWidth);
      distMV.set(d);
      setDist(d);
    };
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [desktop, distMV]);

  const { scrollYProgress } = useScroll({ target: outer, offset: ["start start", "end end"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.0005 });
  const x = useTransform(() => -smooth.get() * distMV.get());
  const bar = useTransform(smooth, [0, 1], ["0%", "100%"]);

  if (!desktop) {
    return (
      <div className={className}>
        {header}
        <div className={cn("no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-4 sm:px-8", trackClassName)}>
          {children}
        </div>
      </div>
    );
  }

  return (
    <div ref={outer} className={cn("relative", className)} style={{ height: `calc(100vh + ${dist}px)` }}>
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
        {header}
        <motion.div ref={track} className={cn("flex w-max gap-8 px-12", trackClassName)} style={{ x }}>
          {children}
        </motion.div>
        <div className="shell mt-10">
          <div className="h-px w-full bg-line">
            <motion.div className="h-full bg-hot" style={{ width: bar }} />
          </div>
        </div>
      </div>
    </div>
  );
}
