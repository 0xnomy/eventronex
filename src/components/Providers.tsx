"use client";

import { MotionConfig } from "motion/react";
import { SmoothScroll } from "./fx/SmoothScroll";
import { Cursor } from "./fx/Cursor";
import { Preloader } from "./fx/Preloader";

/** Honour prefers-reduced-motion for every motion component, plus site-wide FX. */
export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <Preloader />
      <SmoothScroll />
      <Cursor />
      {children}
    </MotionConfig>
  );
}
