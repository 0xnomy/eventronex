import Link from "next/link";
import type { Project } from "@/content/projects";
import { cn } from "@/lib/cn";
import { Img } from "./Img";

type Props = {
  project: Project;
  sizes: string;
  className?: string;
  /** Aspect ratio class for the photo, e.g. "aspect-[4/3]". */
  aspect?: string;
  size?: "md" | "lg";
  priority?: boolean;
  index?: number;
};

/**
 * Project tile: photo zooms and desaturates back to colour on hover, an orange
 * shutter wipes up with the meta, and the title slides along.
 */
export function ProjectCard({ project: p, sizes, className, aspect = "aspect-[4/3]", size = "md", priority, index }: Props) {
  const meta = [p.category, p.city, p.year].filter(Boolean).join(" · ");
  return (
    <Link href={`/work/${p.slug}`} data-cursor="View" className={cn("group block", className)}>
      <article>
        <div className={cn("relative overflow-hidden bg-ink-3", aspect)}>
          <Img
            src={p.cover}
            alt={p.coverAlt}
            fill
            sizes={sizes}
            priority={priority}
            className="object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-110"
          />
          <div className="absolute inset-x-0 bottom-0 translate-y-full bg-hot p-4 text-ink transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:translate-y-0 group-focus-visible:translate-y-0">
            <p className="label">{meta}</p>
            {p.client && <p className="mt-1 text-sm">for {p.client}</p>}
          </div>
          {index !== undefined && (
            <span className="label absolute left-3 top-3 rounded-full bg-ink/70 px-2.5 py-1 text-bone backdrop-blur">
              {String(index + 1).padStart(2, "0")}
            </span>
          )}
        </div>
        <div className="mt-4 flex items-start justify-between gap-4">
          <h3
            className={cn(
              "display transition-[transform,color] duration-500 group-hover:translate-x-2 group-hover:text-hot",
              size === "lg" ? "text-4xl sm:text-5xl" : "text-3xl sm:text-4xl",
            )}
          >
            {p.shortTitle ?? p.title}
          </h3>
          <span aria-hidden className="mt-1 text-2xl transition-transform duration-500 group-hover:-rotate-45 group-hover:text-hot">
            →
          </span>
        </div>
        <p className="label mt-2 text-bone-soft">{p.category}</p>
      </article>
    </Link>
  );
}
