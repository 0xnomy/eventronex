"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from "motion/react";
import { team, type TeamMember } from "@/content/team";
import { waHref } from "@/content/site";
import type { ImageInfo } from "@/lib/images";
import { cn } from "@/lib/cn";
import { getLenis } from "./fx/SmoothScroll";
import { WhatsAppIcon } from "./WhatsAppFab";

type Infos = Record<string, ImageInfo>;
const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Portrait card that tilts towards the cursor in 3D with a moving glare, and
 * opens the full profile on click/tap.
 */
function TeamCard({
  m,
  i,
  info,
  onOpen,
  className,
  big,
  sizes,
}: {
  m: TeamMember;
  i: number;
  info: ImageInfo;
  onOpen: (i: number) => void;
  className?: string;
  big?: boolean;
  sizes: string;
}) {
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const rx = useSpring(useTransform(py, [0, 1], [10, -10]), { stiffness: 220, damping: 18 });
  const ry = useSpring(useTransform(px, [0, 1], [-12, 12]), { stiffness: 220, damping: 18 });
  const gx = useTransform(px, (v) => `${v * 100}%`);
  const gy = useTransform(py, (v) => `${v * 100}%`);
  const glare = useMotionTemplate`radial-gradient(circle at ${gx} ${gy}, rgba(255,255,255,.28), transparent 55%)`;

  return (
    <motion.button
      type="button"
      onClick={() => onOpen(i)}
      data-cursor="Profile"
      aria-label={`${m.name}, ${m.role}. Open profile`}
      className={cn("group relative block w-full text-left [perspective:900px]", className)}
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px -5% 0px 0px" }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: Math.min(i, 5) * 0.06 }}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        const r = e.currentTarget.getBoundingClientRect();
        px.set((e.clientX - r.left) / r.width);
        py.set((e.clientY - r.top) / r.height);
      }}
      onPointerLeave={() => {
        px.set(0.5);
        py.set(0.5);
      }}
      whileTap={{ scale: 0.97 }}
    >
      <motion.div
        layoutId={`team-${m.name}`}
        style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
        className="relative aspect-[3/4] overflow-hidden rounded-[1.25rem] bg-ink-3"
      >
        <Image
          src={info.src}
          alt={`Portrait of ${m.name}, ${m.role}`}
          fill
          sizes={sizes}
          placeholder={info.blurDataURL ? "blur" : "empty"}
          blurDataURL={info.blurDataURL}
          className="object-cover grayscale transition-[filter,transform] duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-105 group-hover:grayscale-0 group-focus-visible:grayscale-0"
          style={{ objectPosition: m.focus }}
        />
        <motion.span aria-hidden className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100" style={{ background: glare }} />
        <span aria-hidden className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-ink/85 to-transparent" />
        <span className="label absolute right-3 top-3 rounded-full bg-ink/60 px-2 py-1 text-bone backdrop-blur">{pad(i + 1)}</span>
        <span
          aria-hidden
          className="label absolute left-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-hot text-base text-ink opacity-0 transition-opacity duration-300 group-hover:opacity-100 max-md:opacity-100"
        >
          +
        </span>
        <div className="absolute inset-x-4 bottom-4" style={{ transform: "translateZ(40px)" }}>
          <p className={cn("display text-bone transition-colors group-hover:text-hot", big ? "text-4xl sm:text-6xl" : "text-2xl sm:text-3xl")}>
            {m.name}
          </p>
          <p className="label mt-1 text-bone/70">{m.role}</p>
        </div>
      </motion.div>
    </motion.button>
  );
}

/** Full-screen profile pop-up with shared-element transition and prev/next. */
function ProfileModal({ index, infos, onClose, onStep }: { index: number | null; infos: Infos; onClose: () => void; onStep: (d: number) => void }) {
  useEffect(() => {
    if (index === null) return;
    const lenis = getLenis();
    lenis?.stop();
    const prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onStep(1);
      if (e.key === "ArrowLeft") onStep(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = prev;
      lenis?.start();
    };
  }, [index, onClose, onStep]);

  const m = index === null ? null : team[index];
  return (
    <AnimatePresence>
      {m && index !== null && (
        <motion.div
          key="profile"
          role="dialog"
          aria-modal="true"
          aria-label={`${m.name}, ${m.role}`}
          data-lenis-prevent
          className="fixed inset-0 z-[80] flex items-end justify-center p-3 sm:items-center sm:p-8"
        >
          <motion.button
            type="button"
            aria-label="Close profile"
            className="absolute inset-0 bg-ink/80 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.div
            className="relative grid max-h-[92svh] w-full max-w-4xl overflow-y-auto rounded-[1.75rem] bg-ink-2 sm:grid-cols-[1fr_1.1fr] sm:overflow-hidden"
            initial={{ y: 60, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 60, opacity: 0 }}
            transition={{ type: "spring", stiffness: 260, damping: 28 }}
          >
            <motion.div layoutId={`team-${m.name}`} className="relative aspect-[4/5] overflow-hidden sm:aspect-auto sm:min-h-[32rem]">
              <Image
                src={infos[m.photo].src}
                alt={`Portrait of ${m.name}, ${m.role}`}
                fill
                sizes="(min-width: 640px) 440px, 100vw"
                className="object-cover"
                style={{ objectPosition: m.focus }}
              />
            </motion.div>
            <div className="flex flex-col p-6 sm:p-10">
              <div className="flex items-center justify-between">
                <span className="label text-hot">
                  {pad(index + 1)} / {pad(team.length)}
                </span>
                <button
                  type="button"
                  onClick={onClose}
                  className="label flex h-11 items-center gap-2 rounded-full border border-line px-4 text-bone hover:border-hot hover:text-hot"
                >
                  Close ✕
                </button>
              </div>
              <AnimatePresence mode="wait">
                <motion.div
                  key={m.name}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -30 }}
                  transition={{ duration: 0.35 }}
                  className="mt-8 flex-1"
                >
                  <p className="label text-bone-soft">{m.role}</p>
                  <h3 className="display mt-3 text-5xl text-bone sm:text-7xl">{m.name}</h3>
                  <p className="serif-i mt-6 text-2xl text-hot sm:text-3xl">Rest assured, you&apos;re in good hands.</p>
                </motion.div>
              </AnimatePresence>
              <a
                href={waHref(`Hi EventroneX! I'd like a quote for my event. (Found you via ${m.name}'s profile.)`)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-hot mt-8 w-full sm:w-auto"
              >
                <WhatsAppIcon className="h-5 w-5" />
                <span>Get a quote on WhatsApp</span>
              </a>
              <div className="mt-6 flex gap-2">
                <button type="button" onClick={() => onStep(-1)} className="btn btn-line flex-1 text-bone" aria-label="Previous team member">
                  <span>← Prev</span>
                </button>
                <button type="button" onClick={() => onStep(1)} className="btn btn-line flex-1 text-bone" aria-label="Next team member">
                  <span>Next →</span>
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function useProfile() {
  const [open, setOpen] = useState<number | null>(null);
  const close = useCallback(() => setOpen(null), []);
  const step = useCallback((d: number) => setOpen((o) => (o === null ? o : (o + d + team.length) % team.length)), []);
  return { open, setOpen, close, step };
}

/** Swipeable strip of tilting portraits (home page). CEO first and larger. */
export function TeamTimeline({ infos }: { infos: Infos }) {
  const { open, setOpen, close, step } = useProfile();
  return (
    <>
      <div
        className="no-scrollbar relative snap-x snap-mandatory overflow-x-auto overscroll-x-contain pb-6 pt-2"
        tabIndex={0}
        role="region"
        aria-label="Team members (scroll sideways for more)"
      >
        <ul className="flex w-max items-end gap-4 px-5 sm:gap-6 sm:px-8 xl:px-12">
          {team.map((m, i) => (
            <li key={m.name} className={cn("shrink-0 snap-start scroll-ml-5", m.featured ? "w-64 sm:w-72" : "w-52 sm:w-60")}>
              <TeamCard m={m} i={i} info={infos[m.photo]} onOpen={setOpen} big={m.featured} sizes={m.featured ? "300px" : "250px"} />
            </li>
          ))}
        </ul>
      </div>
      <ProfileModal index={open} infos={infos} onClose={close} onStep={step} />
    </>
  );
}

/** Grid version for the About page. */
export function TeamGrid({ infos }: { infos: Infos }) {
  const { open, setOpen, close, step } = useProfile();
  return (
    <>
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-6 lg:grid-cols-4">
        {team.map((m, i) => (
          <li key={m.name} className={cn(m.featured && "col-span-2 row-span-2")}>
            <TeamCard
              m={m}
              i={i}
              info={infos[m.photo]}
              onOpen={setOpen}
              big={m.featured}
              className="h-full [&>div]:h-full"
              sizes={m.featured ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 1024px) 25vw, 50vw"}
            />
          </li>
        ))}
      </ul>
      <ProfileModal index={open} infos={infos} onClose={close} onStep={step} />
    </>
  );
}
