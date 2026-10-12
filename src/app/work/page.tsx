import { Suspense } from "react";
import { projects } from "@/content/projects";
import { pageMetadata } from "@/lib/seo";
import { ProjectCard } from "@/components/ProjectCard";
import { WorkGrid } from "@/components/WorkGrid";
import { SectionHeading } from "@/components/SectionHeading";
import { PngDoodle } from "@/components/PngDoodle";
import { CtaBand } from "@/components/CtaBand";

export const metadata = pageMetadata({
  title: "Our Work: Weddings, Corporate Events, Brand Activations & Retail Design",
  description:
    "Portfolio of EventroneX events across Pakistan: Startup Summits, MICHELIN brand activation, weddings, store remodels, festivals and branded merchandise.",
  path: "/work",
});

const aspects = ["aspect-[4/3]", "aspect-[4/5]", "aspect-[1/1]", "aspect-[4/3]", "aspect-[3/4]", "aspect-[16/11]"];
const tilts = [-1, 1.2, -0.6, 0.8, -1.4, 0.5];

export default function WorkPage() {
  const cards = projects.map((p, i) => ({
    slug: p.slug,
    category: p.category,
    node: (
      <ProjectCard
        project={p}
        aspect={aspects[i % aspects.length]}
        tilt={tilts[i % tilts.length]}
        priority={i < 2}
        sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
      />
    ),
  }));

  return (
    <>
      <section className="notebook notebook-spiral relative overflow-hidden pb-24 pt-14 md:pt-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:pl-20">
          <PngDoodle name="triangles-2" className="absolute right-6 top-10 hidden h-36 w-24 md:block" />
          <SectionHeading
            as="h1"
            title="Our work"
            intro="From a sketch on a napkin to a stage under the lights. Filter by chapter, then dive into the story behind each one."
          />
          <Suspense
            fallback={
              <ul className="columns-1 gap-8 sm:columns-2 lg:columns-3">
                {cards.map((c) => (
                  <li key={c.slug} className="mb-12 break-inside-avoid">
                    {c.node}
                  </li>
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
