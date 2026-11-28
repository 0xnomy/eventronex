import { Suspense } from "react";
import { projects } from "@/content/projects";
import { pageMetadata } from "@/lib/seo";
import { ProjectCard } from "@/components/ProjectCard";
import { WorkGrid } from "@/components/WorkGrid";
import { PageHero } from "@/components/PageHero";
import { CtaBand } from "@/components/CtaBand";

export const metadata = pageMetadata({
  title: "Our Work: Corporate Events, Exhibitions & Brand Activations in Pakistan",
  description:
    "Portfolio of EventroneX events across Pakistan: PakWheels Auto Show 2026 booth, Startup Summits, MICHELIN brand activation, conferences, festivals, celebrations, store design and branded merchandise.",
  path: "/work",
});

const aspects = ["aspect-[4/5]", "aspect-[4/5]", "aspect-[4/5]"];

export default function WorkPage() {
  const cards = projects.map((p, i) => ({
    slug: p.slug,
    category: p.category,
    node: (
      <ProjectCard
        project={p}
        index={i}
        aspect={aspects[i % aspects.length]}
        priority={i < 3}
        sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
      />
    ),
  }));

  return (
    <>
      <PageHero
        kicker={`Our work — ${projects.length} projects`}
        title="Our *work*"
        intro="From a sketch on a napkin to a stage under the lights. Filter by chapter, then dive into the story behind each one."
        marquee="Our work"
      />
      <section className="relative py-16 md:py-24">
        <div className="shell">
          <Suspense
            fallback={
              <ul className="grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
                {cards.map((c) => (
                  <li key={c.slug}>{c.node}</li>
                ))}
              </ul>
            }
          >
            <WorkGrid cards={cards} />
          </Suspense>
        </div>
      </section>
      <CtaBand title="Got a chapter we haven't written yet?" />
    </>
  );
}
