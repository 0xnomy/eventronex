"use client";

import { useCallback, useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { site, waHref } from "@/content/site";

export function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden fill="currentColor">
      <path d="M16.004 3C8.832 3 3 8.83 3 16c0 2.29.6 4.53 1.74 6.5L3 29l6.68-1.75A12.96 12.96 0 0 0 16.004 29C23.17 29 29 23.17 29 16S23.17 3 16.004 3Zm0 23.65c-2.02 0-4-.54-5.73-1.57l-.41-.24-3.96 1.04 1.06-3.86-.27-.4A10.6 10.6 0 0 1 5.36 16c0-5.87 4.78-10.65 10.65-10.65S26.65 10.13 26.65 16 21.87 26.65 16 26.65Zm5.84-7.97c-.32-.16-1.89-.93-2.18-1.04-.29-.11-.5-.16-.72.16-.21.32-.82 1.04-1.01 1.25-.19.21-.37.24-.69.08-.32-.16-1.35-.5-2.57-1.59-.95-.85-1.59-1.9-1.78-2.22-.19-.32-.02-.49.14-.65.14-.14.32-.37.48-.56.16-.19.21-.32.32-.53.11-.21.05-.4-.03-.56-.08-.16-.72-1.73-.98-2.37-.26-.62-.52-.54-.72-.55h-.61c-.21 0-.56.08-.85.4-.29.32-1.12 1.09-1.12 2.66 0 1.57 1.14 3.08 1.3 3.3.16.21 2.25 3.43 5.44 4.81.76.33 1.35.52 1.82.67.76.24 1.46.21 2.01.13.61-.09 1.89-.77 2.15-1.52.27-.74.27-1.38.19-1.52-.08-.13-.29-.21-.61-.37Z" />
    </svg>
  );
}

const NUDGE_KEY = "ex-wa-nudge";

/** Quote message that tells the sales team which page the visitor came from. */
function contextMessage(pathname: string) {
  const base = site.whatsapp.message;
  if (pathname === "/" || pathname === "/contact") return base;
  return `${base}\n(I was looking at: ${site.url}${pathname})`;
}

/**
 * The always-there WhatsApp funnel:
 *  - desktop: floating button + a one-time "chat with us" nudge bubble
 *  - mobile: a full-width sticky bar once the visitor scrolls past the hero
 * Every wa.me click is pushed to dataLayer (if analytics is ever added).
 */
export function WhatsAppFab() {
  const pathname = usePathname();
  const href = waHref(contextMessage(pathname));
  const { scrollY, scrollYProgress } = useScroll();
  const [bar, setBar] = useState(false);
  const [nudge, setNudge] = useState(false);

  // Nudge once per session: after 20s or a third of the way down, whichever comes first.
  const showNudge = useCallback(() => {
    if (sessionStorage.getItem(NUDGE_KEY)) return;
    sessionStorage.setItem(NUDGE_KEY, "1");
    setNudge(true);
  }, []);

  useMotionValueEvent(scrollY, "change", (y) => setBar(y > window.innerHeight * 0.6));
  useMotionValueEvent(scrollYProgress, "change", (p) => {
    if (p > 0.35) showNudge();
  });

  useEffect(() => {
    const t = setTimeout(showNudge, 20000);
    return () => clearTimeout(t);
  }, [showNudge]);

  // Funnel analytics hook: one delegated listener for every WhatsApp link on the site.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.('a[href*="wa.me/"]') as HTMLAnchorElement | null;
      if (!a) return;
      const w = window as unknown as { dataLayer?: object[]; fbq?: (...args: unknown[]) => void };
      w.dataLayer?.push({ event: "whatsapp_click", page: location.pathname, label: a.textContent?.trim().slice(0, 60) });
      w.fbq?.("track", "Contact");
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return (
    <>
      {/* Desktop / tablet floating button */}
      <div className="fixed bottom-6 right-6 z-40 hidden items-end gap-3 md:flex">
        <AnimatePresence>
          {nudge && (
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.9 }}
              transition={{ type: "spring", stiffness: 300, damping: 24 }}
              className="relative mb-2 w-64 rounded-2xl rounded-br-sm bg-bone p-4 text-ink shadow-2xl"
              role="status"
            >
              <button
                type="button"
                onClick={() => setNudge(false)}
                aria-label="Dismiss"
                className="absolute right-1.5 top-1.5 flex h-9 w-9 items-center justify-center rounded-full text-ink/60 hover:bg-ink/10"
              >
                ✕
              </button>
              <p className="label text-hot">EventroneX · online</p>
              <p className="mt-2 pr-4 text-[0.95rem] leading-snug">Planning an event? Get a quote from our team on WhatsApp.</p>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setNudge(false)}
                className="btn btn-ink mt-3 min-h-0 w-full py-2.5"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>Chat now</span>
              </a>
            </motion.div>
          )}
        </AnimatePresence>
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with EventroneX on WhatsApp (opens in a new tab)"
          className="group relative flex h-16 w-16 items-center justify-center rounded-full bg-whatsapp text-ink shadow-[0_10px_40px_-10px_rgba(37,211,102,0.7)] transition-transform duration-500 hover:scale-110 hover:-rotate-12"
        >
          <span aria-hidden className="absolute inset-0 animate-ping rounded-full bg-whatsapp/40 [animation-duration:2.4s]" />
          <WhatsAppIcon className="relative h-8 w-8" />
        </a>
      </div>

      {/* Mobile sticky quote bar */}
      <AnimatePresence>
        {bar && (
          <motion.div
            className="fixed inset-x-0 bottom-0 z-40 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 md:hidden"
            initial={{ y: "110%" }}
            animate={{ y: 0 }}
            exit={{ y: "110%" }}
            transition={{ type: "spring", stiffness: 320, damping: 32 }}
          >
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-14 items-center justify-between gap-3 rounded-full bg-whatsapp py-2 pl-5 pr-2 text-ink shadow-[0_-8px_40px_-8px_rgba(0,0,0,0.6)]"
            >
              <span className="flex items-center gap-3">
                <WhatsAppIcon className="h-6 w-6" />
                <span className="font-mono text-[0.8rem] font-medium uppercase tracking-wider">Get a quote on WhatsApp</span>
              </span>
              <span aria-hidden className="flex h-10 w-10 items-center justify-center rounded-full bg-ink text-lg text-whatsapp">
                →
              </span>
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
