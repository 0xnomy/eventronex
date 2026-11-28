"use client";

import { useEffect, useId, useRef, useState } from "react";
import {
  animate,
  motion,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
  type HTMLMotionProps,
} from "motion/react";
import { cn } from "@/lib/cn";

/* ------------------------------------------------------------------ Reveal */

type RevealProps = HTMLMotionProps<"div"> & {
  delay?: number;
  y?: number;
  /** "rise": fade + lift. "clip": wipes open from the bottom edge. "scale": pops in. */
  variant?: "rise" | "clip" | "scale";
};

export function Reveal({ delay = 0, y = 40, variant = "rise", className, children, ...rest }: RevealProps) {
  const from =
    variant === "clip"
      ? { clipPath: "inset(100% 0% 0% 0%)" }
      : variant === "scale"
        ? { opacity: 0, scale: 0.85, rotate: -3 }
        : { opacity: 0, y };
  const to =
    variant === "clip" ? { clipPath: "inset(0% 0% 0% 0%)" } : variant === "scale" ? { opacity: 1, scale: 1, rotate: 0 } : { opacity: 1, y: 0 };
  return (
    <motion.div
      className={className}
      initial={from}
      whileInView={to}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: variant === "clip" ? 1.1 : 0.9, ease: [0.16, 1, 0.3, 1], delay }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

/* ----------------------------------------------------------------- Marquee */

const wrap = (min: number, max: number, v: number) => {
  const r = max - min;
  return ((((v - min) % r) + r) % r) + min;
};

/**
 * Infinite ticker. `speed` is in pixels per second. Scrolling nudges it a
 * little faster (and reverses it when scrolling up); it pauses off-screen.
 */
export function Marquee({
  children,
  speed = 40,
  reverse = false,
  skew = true,
  className,
  itemClassName,
}: {
  children: React.ReactNode;
  speed?: number;
  reverse?: boolean;
  skew?: boolean;
  className?: string;
  itemClassName?: string;
}) {
  const reduce = useReducedMotion();
  const box = useRef<HTMLDivElement>(null);
  const copy = useRef<HTMLDivElement>(null);
  const inView = useInView(box, { margin: "200px 0px" });
  const base = useMotionValue(0);
  const width = useRef(0);
  const { scrollY } = useScroll();
  const vel = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 300 });
  const factor = useTransform(vel, [-2000, 0, 2000], [-1.2, 0, 1.2]);
  const skewX = useTransform(vel, [-3000, 0, 3000], skew ? [6, 0, -6] : [0, 0, 0]);
  const x = useTransform(base, (v) => (width.current ? wrap(-width.current, 0, v) : 0));
  const dir = useRef(reverse ? 1 : -1);

  useEffect(() => {
    const el = copy.current;
    if (!el) return;
    const ro = new ResizeObserver(() => {
      width.current = el.offsetWidth;
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useAnimationFrame((_, delta) => {
    if (reduce || !inView || !width.current) return;
    const f = factor.get();
    if (f < -0.02) dir.current = reverse ? -1 : 1;
    else if (f > 0.02) dir.current = reverse ? 1 : -1;
    const dt = Math.min(delta, 64) / 1000;
    base.set(base.get() + dir.current * speed * dt * (1 + Math.abs(f)));
  });

  return (
    <div ref={box} className={cn("overflow-hidden whitespace-nowrap", className)}>
      <motion.div className="flex w-max flex-nowrap will-change-transform" style={{ x, skewX }}>
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            ref={i === 0 ? copy : undefined}
            className={cn("flex shrink-0 items-center", itemClassName)}
            aria-hidden={i > 0 || undefined}
          >
            {children}
          </div>
        ))}
      </motion.div>
    </div>
  );
}

/* ---------------------------------------------------------------- Magnetic */

export function Magnetic({ children, strength = 0.35, className }: { children: React.ReactNode; strength?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useSpring(0, { stiffness: 200, damping: 15, mass: 0.3 });
  const y = useSpring(0, { stiffness: 200, damping: 15, mass: 0.3 });
  return (
    <motion.div
      ref={ref}
      className={cn("inline-block", className)}
      style={{ x, y }}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        const r = ref.current!.getBoundingClientRect();
        x.set((e.clientX - (r.left + r.width / 2)) * strength);
        y.set((e.clientY - (r.top + r.height / 2)) * strength);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.div>
  );
}

/* ---------------------------------------------------------------- Parallax */

export function Parallax({
  children,
  amount = 80,
  className,
}: {
  children: React.ReactNode;
  amount?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [-amount, amount]);
  return (
    <div ref={ref} className={cn("relative overflow-hidden", className)}>
      <motion.div className="absolute inset-x-0" style={{ y, top: -amount, bottom: -amount }}>
        {children}
      </motion.div>
    </div>
  );
}

/* ----------------------------------------------------------------- Counter */

export function Counter({ to, className, pad = 2 }: { to: number; className?: string; pad?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const c = animate(0, to, { duration: 1.6, ease: [0.16, 1, 0.3, 1], onUpdate: (n) => setV(Math.round(n)) });
    return () => c.stop();
  }, [inView, to]);
  return (
    <span ref={ref} className={cn("tabular-nums", className)} aria-label={String(to)}>
      <span aria-hidden>{String(v).padStart(pad, "0")}</span>
    </span>
  );
}

/* ------------------------------------------------------------ SpinBadge */

/** Circular rotating text badge, e.g. around a CTA arrow. */
export function SpinBadge({ text, className, children }: { text: string; className?: string; children?: React.ReactNode }) {
  const t = `${text} • ${text} • `;
  const id = useId();
  return (
    <span className={cn("relative inline-flex items-center justify-center", className)}>
      <svg viewBox="0 0 200 200" aria-hidden className="absolute inset-0 h-full w-full motion-safe:animate-spin-slow">
        <defs>
          <path id={id} d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
        </defs>
        <text fill="currentColor" style={{ fontFamily: "var(--font-mono)", fontSize: 13.5, letterSpacing: "0.22em", textTransform: "uppercase" }}>
          <textPath href={`#${id}`} textLength="488">
            {t}
          </textPath>
        </text>
      </svg>
      <span className="relative">{children}</span>
    </span>
  );
}
