"use client";

import Link from "next/link";
import { useRef, useSyncExternalStore } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { whatsappHref } from "@/content/site";
import { intro } from "@/lib/intro";
import { SplitText } from "../fx/SplitText";
import { Magnetic, SpinBadge } from "../fx/Motion";
import { SparkTrail } from "../fx/SparkTrail";
import { HeroReel, type ReelItem } from "./HeroReel";

export function Hero({ reel }: { reel: ReelItem[] }) {
  const ref = useRef<HTMLElement>(null);
  const ready = useSyncExternalStore(intro.subscribe, intro.get, intro.server);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "35%"]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const titleScale = useTransform(scrollYProgress, [0, 0.8], [1, 1.12]);

  const fadeIn = (d: number) => ({
    initial: { opacity: 0, y: 30 },
    animate: ready ? { opacity: 1, y: 0 } : undefined,
    transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] as const, delay: d },
  });

  return (
    <section ref={ref} className="grid-bg relative min-h-svh overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_80%_20%,rgba(255,90,31,0.22),transparent_50%),radial-gradient(ellipse_at_10%_90%,rgba(169,139,255,0.14),transparent_45%)]" />
      <SparkTrail className="relative min-h-svh">
        <motion.div style={{ y, opacity: fade }} className="shell relative z-10 flex min-h-svh flex-col justify-end pb-10 pt-[calc(var(--header-h)+2.5rem)]">
          <motion.div {...fadeIn(0.1)} className="mb-8 flex flex-wrap items-center gap-3">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-hot opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-hot" />
            </span>
            <h1 className="label text-bone-soft">Event management company in Islamabad, Lahore &amp; Karachi</h1>
          </motion.div>

          <div className="grid items-end gap-10 lg:grid-cols-[1fr_minmax(17rem,19rem)] xl:grid-cols-[1fr_minmax(18rem,21rem)]">
            <motion.div style={{ scale: titleScale }} className="display origin-bottom-left">
              <SplitText
                as="p"
                trigger="intro"
                stagger={0.08}
                text={"We Create *Experiences.*\nYou Create *Memories.*"}
                className="text-[13vw] leading-[0.82] sm:text-[12vw] lg:text-[8.4vw]"
              />
            </motion.div>
            <div className="w-full max-w-lg lg:max-w-none">
              <HeroReel items={reel} aspect="aspect-[4/3] lg:aspect-[4/5]" />
            </div>
          </div>

          <div className="mt-10 grid items-end gap-8 border-t border-line pt-8 lg:grid-cols-[1.4fr_1fr_auto]">
            <motion.p {...fadeIn(0.7)} className="max-w-xl text-lg leading-relaxed text-bone-soft">
              From corporate events, conferences and birthdays to exhibitions and powerful brand campaigns,
              EventroneX turns bold ideas into unforgettable experiences across Islamabad, Rawalpindi, Lahore and
              Karachi. We bring together creative design, seamless execution, strategic marketing, and customized
              brand merchandise to make your brand stand out.
            </motion.p>
            <motion.div {...fadeIn(0.85)}>
              <p className="serif-i text-3xl text-hot sm:text-4xl">Let&apos;s create something extraordinary.</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Magnetic>
                  <Link href="/work" className="btn btn-bone">
                    <span>View our work</span>
                  </Link>
                </Magnetic>
                <Magnetic>
                  <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="btn btn-hot">
                    <span>Get a Quote on WhatsApp</span>
                  </a>
                </Magnetic>
              </div>
            </motion.div>
            <motion.div {...fadeIn(1)} className="hidden justify-end xl:flex">
              <SpinBadge text="Scroll to explore" className="h-32 w-32 text-bone-soft">
                <span className="text-2xl text-hot">↓</span>
              </SpinBadge>
            </motion.div>
          </div>
        </motion.div>
      </SparkTrail>
    </section>
  );
}
