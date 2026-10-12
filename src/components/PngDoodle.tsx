"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { cn } from "@/lib/cn";

const doodles = {
  "wedding-bells": { w: 376, h: 358 },
  tickets: { w: 633, h: 557 },
  "vip-pass": { w: 367, h: 620 },
  "heart-balloon": { w: 400, h: 589 },
  flower: { w: 260, h: 703 },
  clouds: { w: 573, h: 177 },
  sun: { w: 304, h: 197 },
  birds: { w: 388, h: 149 },
  "clients-stars": { w: 409, h: 409 },
  "rain-lines": { w: 363, h: 513 },
  "pink-burst": { w: 278, h: 326 },
  triangles: { w: 273, h: 316 },
  "triangles-2": { w: 328, h: 540 },
} as const;

export type PngDoodleName = keyof typeof doodles;

/** Detailed hand-drawn doodles from the profile, revealed with a wipe. */
export function PngDoodle({
  name,
  className,
  delay = 0,
}: {
  name: PngDoodleName;
  className?: string;
  delay?: number;
}) {
  const d = doodles[name];
  return (
    <motion.div
      aria-hidden
      className={cn("pointer-events-none select-none", className)}
      initial={{ clipPath: "inset(0 100% 0 0)" }}
      whileInView={{ clipPath: "inset(0 0% 0 0)" }}
      viewport={{ once: true }}
      transition={{ duration: 1.1, ease: "easeInOut", delay }}
    >
      <Image src={`/images/brand/doodle-${name}.png`} alt="" width={d.w} height={d.h} sizes="200px" className="h-full w-full object-contain" />
    </motion.div>
  );
}
