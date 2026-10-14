import Link from "next/link";
import { services } from "@/content/services";
import { getProject } from "@/content/projects";
import { pageMetadata } from "@/lib/seo";
import { cn } from "@/lib/cn";
import { Img } from "@/components/Img";
import { SectionHeading } from "@/components/SectionHeading";
import { ServiceIcon } from "@/components/ServicePillar";
import { Highlight } from "@/components/Highlight";
import { BrushTag } from "@/components/BrushTag";
import { Doodle } from "@/components/Doodle";
import { PngDoodle } from "@/components/PngDoodle";
import { CtaBand } from "@/components/CtaBand";

export const metadata = pageMetadata({
  title: "Services: Event Management & Marketing Solutions",
  description:
    "Event management and execution, event design and production, digital marketing, branding, customized merchandise and corporate gifts, brand activations and corporate communications. EventroneX does it all in-house.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <section className="notebook notebook-spiral relative overflow-hidden pb-10 pt-14 md:pt-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:pl-20">
          <PngDoodle name="rain-lines" className="absolute right-10 top-10 hidden h-40 w-28 opacity-60 md:block" />
          <SectionHeading
            as="h1"
            title="What we do best?"
            intro="We Imagine. We Design. We Execute. Pick one service, or let one team handle the whole show, from the first concept to the final bow."
          />
          <nav aria-label="Services on this page">
            <ul className="flex flex-wrap gap-3">
              {services.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="btn btn-ghost">
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </section>

      {services.map((s, i) => {
        const flip = i % 2 === 1;
        const related = s.projects.map(getProject).filter((p) => p !== undefined);
        return (
          <section key={s.id} id={s.id} aria-labelledby={`${s.id}-title`} className={cn("overflow-hidden py-20 md:py-28", flip && "bg-white/60")}>
            <div className="mx-auto grid max-w-7xl items-start gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
              <div className={cn(flip && "lg:order-2")}>
                <ServiceIcon name={s.icon} />
                <h2 id={`${s.id}-title`} className="mt-6 text-3xl sm:text-4xl">
                  <Highlight rotate={flip ? 2 : -2}>{s.title}</Highlight>
                </h2>
                <p className="hand-title mt-6 text-3xl text-ink-soft">{s.blurb}</p>
                <ul className="mt-8 grid gap-x-8 gap-y-3 sm:grid-cols-2">
                  {s.items.map((it, j) => (
                    <li key={it} className="flex gap-3">
                      <Doodle name="tick" color="var(--logo-coral)" strokeWidth={5} delay={j * 0.06} className="mt-1 h-5 w-6 shrink-0" />
                      <span>{it}</span>
                    </li>
                  ))}
                </ul>
                {s.href && (
                  <Link href={s.href} className="btn btn-ink mt-8 inline-flex">
                    See the catalogue →
                  </Link>
                )}
              </div>
              <div className={cn("relative", flip && "lg:order-1")}>
                <div className={cn("polaroid pb-[0.6rem]", flip ? "rotate-2" : "-rotate-2")}>
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Img src={s.photo} alt={s.photoAlt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
                  </div>
                </div>
                <Doodle
                  name={flip ? "sparkle" : "burst"}
                  color="var(--logo-orange)"
                  strokeWidth={4}
                  className={cn("absolute -top-8 h-14 w-14", flip ? "-left-6" : "-right-6")}
                />
              </div>
            </div>

            {related.length > 0 && (
              <div className="mx-auto mt-14 max-w-7xl px-5 sm:px-8">
                <h3 className="hand-title text-3xl">See it in action</h3>
                <ul className="mt-6 flex flex-wrap gap-x-4 gap-y-6">
                  {related.map((p, j) => (
                    <li key={p.slug}>
                      <Link href={`/work/${p.slug}`} className="inline-block transition-transform hover:-translate-y-0.5">
                        <BrushTag color={p.brush ?? "purple"} rotate={j % 2 ? 1.5 : -1.5} className="text-xl sm:text-2xl" delay={j * 0.05}>
                          {p.shortTitle ?? p.title}
                        </BrushTag>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </section>
        );
      })}

      <CtaBand />
    </>
  );
}
