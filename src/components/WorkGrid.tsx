"use client";

import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { categories, categorySlug, categoryFromSlug, type Category } from "@/content/projects";
import { cn } from "@/lib/cn";

type Card = { slug: string; category: Category; node: React.ReactNode };

/**
 * Filterable masonry grid. The active filter lives in ?category= so it can be
 * shared; cards are pre-rendered on the server and passed in as nodes.
 */
export function WorkGrid({ cards }: { cards: Card[] }) {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const active = categoryFromSlug(params.get("category"));
  const shown = active ? cards.filter((c) => c.category === active) : cards;

  const select = (c?: Category) => {
    const q = new URLSearchParams(params);
    if (c) q.set("category", categorySlug(c));
    else q.delete("category");
    const qs = q.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  const filters: (Category | undefined)[] = [undefined, ...categories];

  return (
    <>
      <div role="group" aria-label="Filter projects by category" className="mb-12 flex flex-wrap gap-2.5">
        {filters.map((c) => {
          const on = c === active;
          const count = c ? cards.filter((x) => x.category === c).length : cards.length;
          return (
            <button
              key={c ?? "all"}
              type="button"
              aria-pressed={on}
              onClick={() => select(c)}
              className={cn(
                "min-h-11 rounded-full border-2 border-ink px-4 py-2 text-sm font-semibold transition-all",
                on ? "-rotate-2 bg-highlight shadow-[3px_3px_0_var(--ink)]" : "bg-white hover:-rotate-1 hover:bg-highlight/40",
              )}
            >
              {c ?? "All"} <span className="ml-1 text-ink-soft">({count})</span>
            </button>
          );
        })}
      </div>

      <p className="sr-only" aria-live="polite">
        Showing {shown.length} {shown.length === 1 ? "project" : "projects"}
        {active ? ` in ${active}` : ""}
      </p>

      <ul className="columns-1 gap-8 sm:columns-2 lg:columns-3">
        <AnimatePresence mode="popLayout" initial={false}>
          {shown.map((c) => (
            <motion.li
              key={c.slug}
              layout
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.92 }}
              transition={{ duration: 0.3 }}
              className="mb-12 break-inside-avoid"
            >
              {c.node}
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </>
  );
}
