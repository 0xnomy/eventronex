import Link from "next/link";
import type { Project } from "@/content/projects";
import { cn } from "@/lib/cn";
import { Img } from "./Img";
import { BrushTag } from "./BrushTag";

type Props = {
  project: Project;
  sizes: string;
  className?: string;
  /** Aspect ratio class for the photo, e.g. "aspect-[4/3]". */
  aspect?: string;
  size?: "md" | "lg";
  priority?: boolean;
  tilt?: number;
};

export function ProjectCard({ project: p, sizes, className, aspect = "aspect-[4/3]", size = "md", priority, tilt = 0 }: Props) {
  const meta = [p.category, p.city, p.year].filter(Boolean).join(" · ");
  return (
    <Link
      href={`/work/${p.slug}`}
      className={cn("group block rounded-sm outline-offset-8", className)}
      style={{ rotate: `${tilt}deg` }}
    >
      <article>
        <div className={cn("polaroid relative transition-transform duration-500 group-hover:-rotate-1 group-hover:scale-[1.015]", "pb-3")}>
          <div className={cn("relative overflow-hidden bg-ink/5", aspect)}>
            <Img
              src={p.cover}
              alt={p.coverAlt}
              fill
              sizes={sizes}
              priority={priority}
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 flex items-end bg-gradient-to-t from-ink/80 via-ink/10 to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
              <p className="translate-y-2 text-sm font-medium text-white transition-transform duration-300 group-hover:translate-y-0">
                {meta}
                {p.client && <span className="block text-white/85">for {p.client}</span>}
              </p>
            </div>
          </div>
        </div>
        <div className="relative z-10 -mt-7 ml-3 flex flex-wrap items-center gap-3">
          <BrushTag
            as="h3"
            color={p.brush ?? "purple"}
            rotate={-2}
            className={size === "lg" ? "text-2xl sm:text-3xl" : "text-xl sm:text-2xl"}
          >
            {p.shortTitle ?? p.title}
          </BrushTag>
        </div>
        <p className="mt-2 ml-3 inline-block rounded-full border border-ink/25 bg-white px-3 py-0.5 text-xs font-semibold uppercase tracking-wider text-ink-soft">
          {p.category}
        </p>
      </article>
    </Link>
  );
}
