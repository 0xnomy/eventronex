import Link from "next/link";
import Image from "next/image";
import { featuredProjects, getProject, projects, categorySlug, type Category } from "@/content/projects";
import { services } from "@/content/services";
import { processSteps, whyUs } from "@/content/process";
import { altFor } from "@/content/alts";
import { whatsappHref } from "@/content/site";
import { imageInfo } from "@/lib/images";
import { cn } from "@/lib/cn";
import { LowPolyBackground } from "@/components/LowPolyBackground";
import { NotebookSection } from "@/components/NotebookSection";
import { SectionHeading } from "@/components/SectionHeading";
import { Highlight } from "@/components/Highlight";
import { Doodle } from "@/components/Doodle";
import { PngDoodle, type PngDoodleName } from "@/components/PngDoodle";
import { PolaroidStack, type PolaroidItem } from "@/components/PolaroidStack";
import { LogoMarquee } from "@/components/LogoMarquee";
import { ServicePillar } from "@/components/ServicePillar";
import { ProjectCard } from "@/components/ProjectCard";
import { VisionExecution } from "@/components/VisionExecution";
import { ProcessPath } from "@/components/ProcessPath";
import { TeamTimeline } from "@/components/TeamTimeline";
import { CtaBand } from "@/components/CtaBand";

const heroShots: { src: string; caption: string; slug: string }[] = [
  { src: "/images/projects/weddings/event-04.jpg", caption: "Weddings", slug: "weddings" },
  { src: "/images/projects/startup-summit-2024-karachi/event-02.jpg", caption: "Startup Summit", slug: "startup-summit-2024-karachi" },
  { src: "/images/projects/michelin-expo-lahore/event-01.jpg", caption: "MICHELIN booth", slug: "michelin-expo-lahore" },
  { src: "/images/projects/terichmir-expedition-2025/event-05.jpg", caption: "Terichmir 2025", slug: "terichmir-expedition-2025" },
];

const chapters: { category: Category; title: string; line: string; doodle: PngDoodleName; tilt: number }[] = [
  { category: "Weddings", title: "Weddings", line: "Mehndis, baraats and walimas, dressed in flowers, light and a lot of love.", doodle: "wedding-bells", tilt: -2 },
  { category: "Commercial", title: "Commercial Events", line: "Expo booths, brand activations and festivals that pull a crowd.", doodle: "tickets", tilt: 1.5 },
  { category: "Corporate", title: "Corporate Events", line: "Summits, signings and ceremonies that run on time and look the part.", doodle: "vip-pass", tilt: -1 },
];

// Asymmetric two-column layout for featured work. On mobile the column wrappers
// use `display: contents` and `order` restores the natural reading order.
const featuredLayout = [
  { col: 0, order: "order-1", aspect: "aspect-[4/3]", tilt: -1, size: "lg" as const },
  { col: 1, order: "order-2", aspect: "aspect-[4/5]", tilt: 1.5, size: "md" as const },
  { col: 0, order: "order-3", aspect: "aspect-[4/3]", tilt: 0.8, size: "lg" as const },
  { col: 1, order: "order-4", aspect: "aspect-[4/5]", tilt: -1.2, size: "md" as const },
  { col: 0, order: "order-5", aspect: "aspect-[16/10]", tilt: -0.6, size: "lg" as const },
];

export default function HomePage() {
  const polaroids: PolaroidItem[] = heroShots.map((s) => ({
    image: imageInfo(s.src),
    alt: altFor(s.src, s.caption, 1),
    caption: s.caption,
    href: `/work/${s.slug}`,
  }));
  const michelin = getProject("michelin-expo-lahore")!;
  const pair = michelin.comparisons![0];

  return (
    <>
      {/* 1. Hero */}
      <LowPolyBackground className="overflow-hidden pb-20 pt-10 sm:pt-14 lg:pb-28" inner="relative">
        <div
          aria-hidden
          className="pointer-events-none absolute -inset-x-40 -inset-y-20 -z-0 bg-[radial-gradient(ellipse_at_25%_45%,rgba(250,250,247,0.92)_0%,rgba(250,250,247,0.75)_40%,transparent_70%)]"
        />
        <div className="relative grid items-center gap-14 lg:grid-cols-[1.05fr_1fr]">
          <div className="relative">
            <Highlight rotate={-2} className="text-xs sm:text-sm">
              Events. Marketing. Experiences. All Under One Roof.
            </Highlight>
            <h1 className="hand-title relative mt-6 text-[2.75rem] leading-[1.1] text-ink sm:text-6xl xl:text-7xl">
              We Create{" "}
              <span className="relative inline-block">
                Experiences
                <Doodle name="burst" trigger="mount" delay={1.6} strokeWidth={5} color="var(--logo-orange)" className="absolute -right-10 -top-7 h-10 w-10 sm:-right-12 sm:h-12 sm:w-12" />
              </span>
              .<br />
              You Create{" "}
              <span className="relative inline-block whitespace-nowrap">
                Memories
                <Doodle
                  name="underline"
                  trigger="mount"
                  delay={0.5}
                  duration={1.3}
                  strokeWidth={5}
                  color="var(--logo-coral)"
                  className="absolute -bottom-2 left-0 h-auto w-full"
                />
              </span>
              .
            </h1>
            <p className="mt-8 max-w-xl text-xl leading-relaxed text-ink sm:text-2xl">
              From spectacular events to powerful brand campaigns, EventroneX turns bold ideas into unforgettable
              experiences. We bring together creative design, seamless execution, strategic marketing, and
              customized brand merchandise to make your brand stand out.
            </p>
            <p className="hand-title mt-5 text-2xl text-brush-purple sm:text-3xl">Let&apos;s create something extraordinary.</p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Link href="/work" className="btn btn-ink">
                View our work
              </Link>
              <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="btn btn-yellow -rotate-1">
                Get a Quote on WhatsApp
              </a>
            </div>
            <Doodle name="curlyArrow" trigger="mount" delay={2} strokeWidth={4} className="absolute -bottom-16 right-6 hidden h-16 w-28 text-ink lg:block" />
            <Doodle name="triangles" trigger="mount" delay={1.9} strokeWidth={3.5} className="absolute -bottom-24 left-[42%] hidden h-20 w-16 text-ink/60 xl:block" />
          </div>
          <div className="relative mx-auto w-full max-w-md sm:max-w-lg lg:max-w-none">
            <PolaroidStack items={polaroids} />
            <Doodle name="star" trigger="mount" delay={2.2} strokeWidth={4} color="var(--logo-amber)" className="absolute -right-2 -top-6 h-12 w-12" />
            <Doodle name="sparkle" trigger="mount" delay={2.4} strokeWidth={3} color="var(--brush-purple)" className="absolute -bottom-4 left-4 h-10 w-10" />
          </div>
        </div>
      </LowPolyBackground>

      {/* 2. Client marquee */}
      <section aria-labelledby="clients-title" className="border-y-2 border-ink/10 bg-paper py-12">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <h2 id="clients-title" className="hand-title mb-6 text-center text-3xl text-ink sm:text-4xl">
            Organizations that placed their trust in us…
          </h2>
        </div>
        <LogoMarquee />
      </section>

      {/* 2.5 Showreel */}
      <section aria-labelledby="showreel-title" className="relative overflow-hidden py-20 md:py-28">
        <PngDoodle name="clouds" className="absolute left-4 top-6 hidden h-14 w-44 opacity-60 md:block" />
        <div className="mx-auto max-w-4xl px-5 text-center sm:px-8">
          <Highlight rotate={2} className="text-xs sm:text-sm">
            Watch us in action
          </Highlight>
          <h2 id="showreel-title" className="hand-title relative mt-6 inline-block text-4xl text-ink sm:text-5xl">
            The magic behind the madness
            <Doodle
              name="underlineLong"
              trigger="mount"
              strokeWidth={3.5}
              color="var(--logo-coral)"
              className="absolute -bottom-4 left-0 h-auto w-full"
            />
          </h2>
          <div className="relative mt-12">
            <div className="polaroid -rotate-1 pb-[0.6rem]">
              <div className="relative aspect-video overflow-hidden">
                <iframe
                  src="https://www.youtube-nocookie.com/embed/7TsNsXE62yA"
                  title="EventroneX showreel"
                  className="absolute inset-0 h-full w-full"
                  loading="lazy"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              </div>
            </div>
            <Doodle name="star" color="var(--logo-amber)" strokeWidth={4} className="absolute -right-3 -top-7 h-12 w-12 sm:-right-6" />
            <Doodle name="sparkle" color="var(--brush-purple)" strokeWidth={3} className="absolute -bottom-5 left-2 h-10 w-10" />
          </div>
        </div>
      </section>

      {/* 3. What we do best */}
      <section className="relative py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            title="What we do best?"
            intro="Seven services under one roof, so your event, your brand and your campaign all come from the same sketchbook."
          />
          <PngDoodle name="clouds" className="absolute right-6 top-16 hidden h-16 w-52 md:block" />
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => (
              <ServicePillar
                key={s.id}
                service={s}
                index={i}
                compact
                className={cn(i === services.length - 1 && "md:col-span-2 lg:col-span-1 lg:col-start-2")}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 4. Featured work */}
      <section className="relative pb-24 pt-8 md:pb-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading title="Featured work" doodle="star" doodleColor="var(--logo-amber)" className="mb-0 md:mb-0" />
            <Link href="/work" className="btn btn-ghost">
              See all {projects.length} projects
            </Link>
          </div>
          <div className="mt-14 flex flex-col gap-16 lg:flex-row lg:items-start lg:gap-12">
            {[0, 1].map((col) => (
              <div
                key={col}
                className={cn("contents lg:flex lg:flex-col lg:gap-20", col === 0 ? "lg:w-7/12" : "lg:mt-36 lg:w-5/12")}
              >
                {featuredProjects.slice(0, featuredLayout.length).map((p, i) => {
                  const l = featuredLayout[i];
                  if (l.col !== col) return null;
                  return (
                    <ProjectCard
                      key={p.slug}
                      project={p}
                      aspect={l.aspect}
                      size={l.size}
                      tilt={l.tilt}
                      className={l.order}
                      sizes={col === 0 ? "(min-width: 1024px) 55vw, 100vw" : "(min-width: 1024px) 40vw, 100vw"}
                    />
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Vision → Execution */}
      <LowPolyBackground soft className="py-20 md:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.6fr]">
          <div>
            <Highlight rotate={-3} className="text-sm">Vision → Execution</Highlight>
            <h2 className="hand-title mt-5 text-5xl sm:text-6xl">We sketch it. Then we build it.</h2>
            <p className="mt-5 text-lg leading-relaxed text-ink">
              Every project starts as a 3D vision you can walk around in before a single nail goes in. Drag the
              slider to see the MICHELIN booth we designed for Pak Punjab Tyres, then the real thing at Expo
              Center Lahore.
            </p>
            <Link href={`/work/${michelin.slug}`} className="btn btn-ink mt-8">
              See the full case study
            </Link>
          </div>
          <VisionExecution
            vision={imageInfo(pair.vision)}
            execution={imageInfo(pair.execution)}
            visionAlt={altFor(pair.vision, michelin.title, 1)}
            executionAlt={altFor(pair.execution, michelin.title, 2)}
            sizes="(min-width: 1024px) 60vw, 100vw"
          />
        </div>
      </LowPolyBackground>

      {/* 6. Chapters */}
      <NotebookSection aria-labelledby="chapters-title">
        <SectionHeading id="chapters-title" title="Pick a chapter" intro="Every event type gets its own page in our notebook." />
        <ul className="grid gap-10 md:grid-cols-3">
          {chapters.map((c, i) => {
            const count = projects.filter((p) => p.category === c.category).length;
            return (
              <li key={c.category}>
                <Link
                  href={`/work?category=${categorySlug(c.category)}`}
                  className="group relative block h-full rounded-lg border-2 border-ink bg-white/90 p-8 shadow-[5px_5px_0_var(--ink)] transition-transform duration-300 hover:-translate-y-1 hover:rotate-0"
                  style={{ rotate: `${c.tilt}deg` }}
                >
                  <PngDoodle name={c.doodle} delay={i * 0.15} className="h-28 w-28 transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110" />
                  <h3 className="hand-title mt-5 text-4xl">{c.title}</h3>
                  <p className="mt-3 text-ink-soft">{c.line}</p>
                  <p className="mt-6 inline-flex items-center gap-2 font-punch text-sm font-extrabold">
                    <span className="bg-highlight px-2 py-0.5">
                      {count} {count === 1 ? "project" : "projects"}
                    </span>
                    <Doodle name="arrow" strokeWidth={8} className="h-4 w-9 transition-transform group-hover:translate-x-1" />
                  </p>
                </Link>
              </li>
            );
          })}
        </ul>
      </NotebookSection>

      {/* 7. Why choose us */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading title="Why choose us?" align="center" doodle="underline" doodleColor="var(--brush-purple)" />
          <ul className="grid gap-12 md:grid-cols-3">
            {whyUs.map((w, i) => (
              <li key={w.title} className="text-center">
                <Image src={w.icon} alt="" width={313} height={313} sizes="112px" className="mx-auto h-28 w-28" />
                <h3 className="mt-6 text-xl">
                  <Highlight rotate={i % 2 ? 2 : -2} delay={i * 0.12}>
                    {w.title}
                  </Highlight>
                </h3>
                <p className="mx-auto mt-4 max-w-xs text-ink-soft">{w.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 8. Process teaser */}
      <NotebookSection aria-labelledby="process-title" className="overflow-hidden">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading id="process-title" title="Our workflow" intro="Eleven steps from first chai to final archive." className="mb-0 md:mb-0" />
          <Link href="/process" className="btn btn-ghost">
            Walk through the process
          </Link>
        </div>
        <ProcessPath steps={processSteps} variant="compact" className="mt-14" />
      </NotebookSection>

      {/* 9. Team teaser */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading title="Rest assured, you're in good hands." className="mb-0 max-w-3xl md:mb-0" />
            <Link href="/about#team" className="btn btn-ghost">
              Meet the team
            </Link>
          </div>
          <div className="mt-14">
            <TeamTimeline />
          </div>
        </div>
      </section>

      {/* 10. CTA */}
      <CtaBand />
    </>
  );
}
