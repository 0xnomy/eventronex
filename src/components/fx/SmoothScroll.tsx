"use client";

import Lenis from "lenis";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

let instance: Lenis | null = null;
export const getLenis = () => instance;

/** Inertia scrolling via Lenis. Off for reduced motion and inside dialogs/lightboxes. */
export function SmoothScroll() {
  const pathname = usePathname();

  useEffect(() => {
    // Native scrolling is best on touch screens; Lenis is for wheel/trackpad only.
    if (window.matchMedia("(prefers-reduced-motion: reduce), (pointer: coarse)").matches) return;
    const lenis = new Lenis({
      lerp: 0.12,
      autoRaf: true,
      anchors: { offset: -80 },
      prevent: (node) => !!node.closest?.("dialog, .yarl__root, [data-lenis-prevent]"),
    });
    instance = lenis;
    return () => {
      lenis.destroy();
      instance = null;
    };
  }, []);

  // Route change: jump to top instantly so the next page starts clean.
  useEffect(() => {
    if (!window.location.hash) instance?.scrollTo(0, { immediate: true, force: true });
  }, [pathname]);

  return null;
}
