"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, animate, motion, useMotionValue, useTransform } from "motion/react";
import { intro } from "@/lib/intro";

const WORD = "EVENTRONEX";
const SEEN = "ex-intro";

/** First-load curtain: a 0→100 counter and the wordmark, then a hard wipe upward. */
export function Preloader() {
  // Only the home page gets the curtain; deep links (search traffic) render instantly.
  const home = usePathname() === "/";
  const [show, setShow] = useState(home);
  const n = useMotionValue(0);
  const txt = useTransform(n, (v) => String(Math.round(v)).padStart(3, "0"));
  const bar = useTransform(n, (v) => `${v}%`);

  useEffect(() => {
    let seen = false;
    try {
      seen = !!sessionStorage.getItem(SEEN);
    } catch {}
    // Returning visitors (same tab session) and reduced-motion users skip the curtain.
    if (!home || seen || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      intro.finish();
      const t = setTimeout(() => setShow(false), 0);
      return () => clearTimeout(t);
    }
    const c = animate(n, 100, {
      duration: 1,
      ease: [0.7, 0, 0.2, 1],
      onComplete: () => {
        try {
          sessionStorage.setItem(SEEN, "1");
        } catch {}
        setShow(false);
        intro.finish();
      },
    });
    return () => c.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps -- first load only
  }, [n]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="pre"
          aria-hidden
          data-preloader
          className="fixed inset-0 z-[95] flex flex-col justify-between bg-ink p-5 text-bone sm:p-10"
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          initial={{ clipPath: "inset(0 0 0% 0)" }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
        >
          <div className="label flex justify-between text-bone-soft">
            <span>Planning Experiences</span>
            <span>Lahore / Karachi / Islamabad</span>
          </div>
          <div className="overflow-hidden">
            <div className="display-wide flex text-[13vw] leading-none">
              {WORD.split("").map((ch, i) => (
                <motion.span
                  key={i}
                  initial={{ y: "105%" }}
                  animate={{ y: 0 }}
                  transition={{ delay: 0.05 * i, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                  className={i === WORD.length - 1 ? "text-hot" : undefined}
                >
                  {ch}
                </motion.span>
              ))}
            </div>
          </div>
          <div>
            <div className="flex items-end justify-between">
              <motion.span className="display text-7xl tabular-nums sm:text-9xl">{txt}</motion.span>
              <span className="label pb-3 text-bone-soft">Loading the show</span>
            </div>
            <div className="mt-4 h-px w-full bg-line">
              <motion.div className="h-full bg-hot" style={{ width: bar }} />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
