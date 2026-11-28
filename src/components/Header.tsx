"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { nav, site, whatsappHref } from "@/content/site";
import { cn } from "@/lib/cn";
import { Logo } from "./Logo";
import { Scramble } from "./fx/Scramble";
import { WhatsAppIcon } from "./WhatsAppFab";

export function Header() {
  const pathname = usePathname();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 24);
    setHidden(y > 300 && y > prev);
  });

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
    document.documentElement.style.overflow = open ? "hidden" : "";
  }, [open]);

  // Close the menu whenever the route changes.
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  // On the home page the nav pill follows whichever section (data-nav) is on screen,
  // so every header item visibly maps to a block of the home page.
  const [spy, setSpy] = useState<string | null>(null);
  useEffect(() => {
    if (pathname !== "/") return;
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-nav]"));
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setSpy(e.target.getAttribute("data-nav"));
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => {
      io.disconnect();
      setSpy(null);
    };
  }, [pathname]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(href + "/");
  const isLit = (href: string) => (pathname === "/" ? spy === href : isActive(href));

  const items = [{ href: "/", label: "Home" }, ...nav];

  return (
    <>
      <motion.header
        className={cn(
          "fixed inset-x-0 top-0 z-50 h-[var(--header-h)] transition-[background-color,border-color] duration-500",
          scrolled ? "border-b border-line bg-ink/92" : "border-b border-transparent",
        )}
        animate={{ y: hidden && !open ? "-100%" : "0%" }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      >
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:bg-hot focus:px-3 focus:py-2 focus:text-ink"
        >
          Skip to content
        </a>
        <div className="shell flex h-full items-center justify-between gap-2 max-[359px]:px-3">
          <Link href="/" aria-label="EventroneX home" className="shrink-0 text-bone">
            <Logo priority />
          </Link>

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-1 rounded-full border border-line bg-ink/40 px-2 py-1.5 backdrop-blur">
              {nav.map((item) => {
                const on = isLit(item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={isActive(item.href) ? "page" : undefined}
                      className={cn(
                        "relative block rounded-full px-3.5 py-1.5 transition-colors",
                        on ? "text-ink" : "text-bone hover:text-hot",
                      )}
                    >
                      {on && (
                        <motion.span
                          layoutId="nav-pill"
                          className="absolute inset-0 rounded-full bg-bone"
                          transition={{ type: "spring", stiffness: 400, damping: 32 }}
                        />
                      )}
                      <Scramble text={item.label} className="relative" />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="btn btn-hot hidden min-h-0 py-2.5 sm:inline-flex">
              <span className="relative inline-block h-2 w-2 rounded-full bg-ink">
                <span className="absolute inset-0 animate-ping rounded-full bg-ink/60" />
              </span>
              <span>Get a quote</span>
            </a>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Get a quote on WhatsApp (opens in a new tab)"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-whatsapp text-ink sm:hidden"
            >
              <WhatsAppIcon className="h-6 w-6" />
            </a>
            <button
              type="button"
              className="group flex h-11 w-11 flex-col items-center justify-center gap-1.5 rounded-full border border-line bg-ink/50 backdrop-blur lg:hidden"
              aria-label="Open menu"
              aria-haspopup="dialog"
              aria-expanded={open}
              onClick={() => setOpen(true)}
            >
              <span className="h-px w-5 bg-bone transition-transform group-hover:translate-x-1" />
              <span className="h-px w-5 bg-bone transition-transform group-hover:-translate-x-1" />
            </button>
          </div>
        </div>
      </motion.header>

      <dialog
        ref={dialogRef}
        aria-label="Site menu"
        onClose={() => setOpen(false)}
        data-lenis-prevent
        className="m-0 h-dvh max-h-none w-screen max-w-none overflow-y-auto bg-transparent p-0 text-ink backdrop:bg-transparent"
      >
        <AnimatePresence>
          {open && (
            <motion.div
              key="menu"
              className="flex min-h-dvh flex-col bg-hot px-5 pb-8 pt-4 sm:px-8"
              initial={{ clipPath: "circle(0% at 100% 0%)" }}
              animate={{ clipPath: "circle(150% at 100% 0%)" }}
              exit={{ clipPath: "circle(0% at 100% 0%)" }}
              transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
            >
              <div className="flex h-[calc(var(--header-h)-1rem)] items-center justify-between">
                <Logo />
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="label flex h-11 items-center gap-2 rounded-full border border-ink px-4"
                  aria-label="Close menu"
                >
                  Close ✕
                </button>
              </div>

              <nav aria-label="Mobile" className="mt-8 flex-1">
                <ul>
                  {items.map((item, i) => (
                    <li key={item.href} className="overflow-hidden border-b border-ink/20">
                      <motion.div
                        initial={{ y: "100%" }}
                        animate={{ y: 0 }}
                        transition={{ delay: 0.25 + i * 0.05, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                      >
                        <Link
                          href={item.href}
                          onClick={() => setOpen(false)}
                          aria-current={isActive(item.href) ? "page" : undefined}
                          className="flex items-baseline justify-between py-2"
                        >
                          <span className="display text-[3.4rem] sm:text-7xl">{item.label}</span>
                          <span className="label">{String(i + 1).padStart(2, "0")}</span>
                        </Link>
                      </motion.div>
                    </li>
                  ))}
                </ul>
              </nav>

              <div className="mt-8 space-y-4">
                <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="btn btn-ink w-full">
                  <span>Get a quote on WhatsApp</span>
                </a>
                <p className="label text-center">
                  <a className="link-u" href={`mailto:${site.email}`}>
                    {site.email}
                  </a>
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </dialog>
    </>
  );
}
