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
                "label relative min-h-11 rounded-full border px-4 py-2 transition-colors",
                on ? "border-hot text-ink" : "border-line text-bone hover:border-bone",
              )}
            >
              {on && (
                <motion.span
                  layoutId="work-filter"
                  className="absolute inset-0 -z-0 rounded-full bg-hot"
                  transition={{ type: "spring", stiffness: 400, damping: 32 }}
                />
              )}
              <span className="relative">
                {c ?? "All"} <sup className="ml-0.5 opacity-60">{String(count).padStart(2, "0")}</sup>
              </span>
            </button>
          );
        })}
      </div>

      <p className="sr-only" aria-live="polite">
        Showing {shown.length} {shown.length === 1 ? "project" : "projects"}
        {active ? ` in ${active}` : ""}
      </p>

      <ul className="grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout" initial={false}>
          {shown.map((c) => (
            <motion.li
              key={c.slug}
              layout
              initial={{ opacity: 0, y: 40, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
              {c.node}
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </>
  );
}
