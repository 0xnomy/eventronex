"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { nav, site, whatsappHref } from "@/content/site";
import { cn } from "@/lib/cn";
import { Logo } from "./Logo";
import { Doodle } from "./Doodle";

export function Header() {
  const pathname = usePathname();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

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

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(href + "/");

  return (
    <header
      className={cn(
        "sticky top-0 z-50 h-[var(--header-h)] border-b transition-colors duration-300",
        scrolled ? "border-ink/10 bg-paper/90 backdrop-blur-md" : "border-transparent bg-paper/60 backdrop-blur-sm",
      )}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:bg-highlight focus:px-3 focus:py-2 focus:font-bold"
      >
        Skip to content
      </a>
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
        <Link href="/" aria-label="EventroneX home" className="shrink-0">
          <Logo priority />
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className="group relative isolate px-3 py-2 font-medium text-ink"
                >
                  {item.label}
                  <span
                    aria-hidden
                    className={cn(
                      "absolute inset-x-2 bottom-1.5 -z-10 h-2.5 origin-left -rotate-1 bg-highlight transition-transform duration-300",
                      isActive(item.href) ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100",
                    )}
                  />
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="btn btn-yellow hidden -rotate-1 sm:inline-flex">
            Get a quote
          </a>
          <button
            type="button"
            className="flex h-11 w-11 items-center justify-center rounded-md border-2 border-ink bg-white lg:hidden"
            aria-label="Open menu"
            aria-haspopup="dialog"
            aria-expanded={open}
            onClick={() => setOpen(true)}
          >
            <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
              <path d="M4 7c4-1 12 1 16 0M4 12.5c5 1 11-1 16 0M4 18c4-1 12 1 16 0" />
            </svg>
          </button>
        </div>
      </div>

      <dialog
        ref={dialogRef}
        aria-label="Site menu"
        onClose={() => setOpen(false)}
        className="notebook notebook-spiral m-0 h-dvh max-h-none w-screen max-w-none overflow-y-auto p-0 text-ink backdrop:bg-ink/40"
      >
        <div className="flex min-h-full flex-col px-6 pb-10 pt-4 sm:px-10 lg:pl-20">
          <div className="flex items-center justify-between">
            <Logo />
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="flex h-11 w-11 items-center justify-center rounded-md border-2 border-ink bg-white"
              aria-label="Close menu"
            >
              <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
                <path d="M5 5c5 4 9 10 14 14M19 5C14 10 10 13 5 19" />
              </svg>
            </button>
          </div>

          <nav aria-label="Mobile" className="mt-10 flex-1">
            <ul className="space-y-2">
              {[{ href: "/", label: "Home" }, ...nav].map((item, i) => (
                <li key={item.href} className="flex items-center gap-3">
                  {open && (
                    <Doodle
                      name="arrow"
                      trigger="mount"
                      delay={0.08 * i}
                      strokeWidth={7}
                      className={cn("h-6 w-12 shrink-0", isActive(item.href) ? "text-logo-coral" : "text-ink/25")}
                    />
                  )}
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className="hand-title py-1 text-5xl text-ink"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="mt-10 space-y-4">
            <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="btn btn-yellow w-full">
              Get a quote on WhatsApp
            </a>
            <p className="text-center text-sm text-ink-soft">
              <a className="link-underline" href={`mailto:${site.email}`}>
                {site.email}
              </a>
            </p>
          </div>
        </div>
      </dialog>
    </header>
  );
}
