import meta from "@/content/image-meta.json";

export type ImageInfo = {
  src: string;
  width: number;
  height: number;
  blurDataURL?: string;
};

type Meta = Record<string, { w: number; h: number; blur: string }>;
const table = meta as Meta;

/**
 * Size + blur placeholder for an image under /public. Data comes from
 * src/content/image-meta.json, regenerated on every build, so originals can be
 * swapped for higher-resolution files without touching code.
 * Only call this from server components; pass the result to client components.
 */
export function imageInfo(src: string): ImageInfo {
  const m = table[src];
  if (!m) {
    if (process.env.NODE_ENV !== "production") {
      console.warn(`[images] no metadata for ${src}; run \`npm run images:meta\``);
    }
    return { src, width: 1200, height: 800 };
  }
  return { src, width: m.w, height: m.h, blurDataURL: m.blur };
}

export const isPortrait = (i: ImageInfo) => i.height > i.width * 1.05;
