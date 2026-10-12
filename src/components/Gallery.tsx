"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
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
          <li key={it.image.src} className="break-inside-avoid">
            <button
              type="button"
              onClick={() => open(i)}
              className={cn(
                "group block w-full text-left transition-transform duration-300",
                variant === "polaroid" ? "polaroid hover:z-10 hover:scale-[1.03] hover:!rotate-0" : "overflow-hidden rounded-sm hover:-rotate-[0.6deg]",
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
                  "h-auto w-full transition-transform duration-500",
                  variant === "masonry" && "group-hover:scale-[1.03]",
                )}
              />
            </button>
          </li>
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
