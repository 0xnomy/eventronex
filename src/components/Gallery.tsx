"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { motion } from "motion/react";
import type { ImageInfo } from "@/lib/images";
import { cn } from "@/lib/cn";
import { Photo } from "./Photo";

const LightboxView = dynamic(() => import("./LightboxView"), { ssr: false });

export type GalleryItem = { image: ImageInfo; alt: string };

type Props = {
  items: GalleryItem[];
  variant?: "masonry" | "polaroid";
  className?: string;
  label: string;
};

const tilts = [-2.5, 1.5, -1, 2.5, -1.8, 1, -0.5, 2];

/** Photo grid (masonry or tilted polaroids) that opens a full-screen lightbox. */
export function Gallery({ items, variant = "masonry", className, label }: Props) {
  const [index, setIndex] = useState(-1);
  const [loaded, setLoaded] = useState(false);

  const open = (i: number) => {
    setLoaded(true);
    setIndex(i);
  };

  return (
    <>
      <ul
        aria-label={label}
        className={cn(
          variant === "masonry"
            ? "columns-1 gap-4 sm:columns-2 lg:columns-3 [&>li]:mb-4"
            : "grid grid-cols-2 gap-5 sm:gap-8 md:grid-cols-3 lg:grid-cols-4",
          className,
        )}
      >
        {items.map((it, i) => (
          <motion.li
            key={it.image.src}
            className="break-inside-avoid"
            initial={{ opacity: 0, y: 70 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px -8% 0px" }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: (i % 3) * 0.08 }}
          >
            <button
              type="button"
              data-cursor="Zoom"
              onClick={() => open(i)}
              className={cn(
                "group block w-full text-left transition-transform duration-300",
                variant === "polaroid" ? "overflow-hidden rounded-xl bg-bone p-2 hover:z-10 hover:scale-[1.04] hover:!rotate-0" : "overflow-hidden rounded-xl",
              )}
              style={variant === "polaroid" ? { rotate: `${tilts[i % tilts.length]}deg` } : undefined}
              aria-label={`Open image ${i + 1} of ${items.length}: ${it.alt}`}
            >
              <Photo
                image={it.image}
                alt={it.alt}
                sizes={
                  variant === "masonry"
                    ? "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    : "(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
                }
                className={cn(
                  "h-auto w-full transition-[transform,filter] duration-700 ease-[cubic-bezier(.16,1,.3,1)]",
                  variant === "masonry" && "grayscale-[30%] group-hover:scale-105 group-hover:grayscale-0",
                )}
              />
            </button>
          </motion.li>
        ))}
      </ul>
      {loaded && (
        <LightboxView
          index={index}
          onClose={() => setIndex(-1)}
          slides={items.map((it) => ({
            src: it.image.src,
            width: it.image.width,
            height: it.image.height,
            blurDataURL: it.image.blurDataURL,
            alt: it.alt,
          }))}
        />
      )}
    </>
  );
}
