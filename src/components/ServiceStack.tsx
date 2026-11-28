"use client";

import Link from "next/link";
import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import type { Service } from "@/content/services";
import type { ImageInfo } from "@/lib/images";
import { cn } from "@/lib/cn";
import { Photo } from "./Photo";
import { waHref } from "@/content/site";
import { WhatsAppIcon } from "./WhatsAppFab";
import { ServiceIcon } from "./ServiceIcon";

type Item = { service: Service; image: ImageInfo };

const tones = ["bg-ink-2", "bg-bone text-ink", "bg-ink-3", "bg-hot text-ink", "bg-ink-2", "bg-violet text-ink", "bg-bone text-ink"];

function Card({ item, i, n, progress }: { item: Item; i: number; n: number; progress: MotionValue<number> }) {
  const s = item.service;
  const start = i / n;
  const scale = useTransform(progress, [start, 1], [1, 1 - (n - i) * 0.035]);
  const rotate = useTransform(progress, [start, 1], [0, i % 2 ? 1.2 : -1.2]);
  const items = s.items.slice(0, 4);
  const dark = !/text-ink/.test(tones[i % tones.length]);
  return (
    <div className="sticky md:h-[78vh] md:min-h-[34rem]" style={{ top: `calc(var(--header-h) + ${i * 1.25}rem)` }}>
      <motion.article
        style={{ scale, rotate }}
        className={cn(
          "grid h-full origin-top overflow-hidden rounded-[1.75rem] border border-line md:grid-cols-[1.15fr_1fr]",
          tones[i % tones.length],
        )}
      >
        <div className="relative aspect-[16/9] md:hidden">
          <Photo image={item.image} alt={s.photoAlt} fill sizes="100vw" className="object-cover" />
        </div>
        <div className="flex flex-col p-6 sm:p-10">
          <div className="flex items-center justify-between">
            <ServiceIcon name={s.icon} inverse={!dark} className="h-16 w-16" />
            <span className="display text-6xl opacity-25 sm:text-8xl">{String(i + 1).padStart(2, "0")}</span>
          </div>
          <h3 className="display mt-8 text-4xl sm:text-5xl lg:text-6xl">{s.title}</h3>
          <ul className="mt-6 flex flex-wrap gap-2">
            {items.map((it) => (
              <li key={it} className={cn("rounded-full border px-3 py-1 text-sm", dark ? "border-line" : "border-ink/25")}>
                {it}
              </li>
            ))}
            {s.items.length > items.length && (
              <li className="px-1 py-1 text-sm opacity-70">…and {s.items.length - items.length} more</li>
            )}
          </ul>
          <div className="mt-auto flex flex-wrap gap-2 pt-8">
            <a
              href={waHref(`Hi EventroneX! I'd like a quote for ${s.title}.`)}
              target="_blank"
              rel="noopener noreferrer"
              className={cn("btn", dark ? "btn-hot" : "btn-ink")}
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span>Get a quote</span>
            </a>
            <Link href={s.href ?? `/services#${s.id}`} className="btn btn-line" data-cursor="Read">
              <span>Learn more →</span>
            </Link>
          </div>
        </div>
        <div className="relative hidden md:block">
          <Photo image={item.image} alt={s.photoAlt} fill sizes="45vw" className="object-cover" />
        </div>
      </motion.article>
    </div>
  );
}

/** Services as a deck of sticky cards that pile up and tilt as you scroll. */
export function ServiceStack({ items }: { items: Item[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  return (
    <div ref={ref} className="relative space-y-6 md:space-y-[12vh]">
      {items.map((it, i) => (
        <Card key={it.service.id} item={it} i={i} n={items.length} progress={scrollYProgress} />
      ))}
    </div>
  );
}
