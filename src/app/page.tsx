import Link from "next/link";
import { featuredProjects, getProject, projects, categorySlug, type Category } from "@/content/projects";
import { services } from "@/content/services";
import { processSteps, whyUs } from "@/content/process";
import { team } from "@/content/team";
import { clients } from "@/content/clients";
import { altFor } from "@/content/alts";
import { imageInfo } from "@/lib/images";
import { cn } from "@/lib/cn";
import { SectionHeading } from "@/components/SectionHeading";
import { LogoMarquee } from "@/components/LogoMarquee";
import { ServiceStack } from "@/components/ServiceStack";
import { ProjectCard } from "@/components/ProjectCard";
import { VisionExecution } from "@/components/VisionExecution";
import { ProcessPath } from "@/components/ProcessPath";
import { TeamTimeline } from "@/components/TeamTimeline";
import { CtaBand } from "@/components/CtaBand";
import { Hero } from "@/components/home/Hero";
import { Tapes } from "@/components/home/Tapes";
import { Showreel } from "@/components/home/Showreel";
import { homeFaqs } from "@/content/landing";
import { Faq } from "@/components/Faq";
import { AboutIntro, BlogTeaser, ContactTeaser, LatestEvent, MerchTeaser } from "@/components/home/Sections";
import { HoverList } from "@/components/fx/HoverList";
import { HorizontalScroll } from "@/components/fx/HorizontalScroll";
import { Counter, Magnetic, Reveal } from "@/components/fx/Motion";
import { SplitText } from "@/components/fx/SplitText";

const heroShots: { src: string; caption: string; slug: string }[] = [
  { src: "/images/projects/pakwheels-auto-show-2026/event-01.jpg", caption: "PakWheels 2026", slug: "pakwheels-auto-show-2026-leao-tire" },
  { src: "/images/projects/weddings/event-04.jpg", caption: "Weddings", slug: "weddings" },
  { src: "/images/projects/startup-summit-2024-karachi/event-02.jpg", caption: "Startup Summit", slug: "startup-summit-2024-karachi" },
  { src: "/images/projects/michelin-expo-lahore/event-01.jpg", caption: "MICHELIN booth", slug: "michelin-expo-lahore" },
  { src: "/images/projects/terichmir-expedition-2025/event-05.jpg", caption: "Terichmir 2025", slug: "terichmir-expedition-2025" },
  { src: "/images/projects/startup-summit-2025-gb/event-01.jpg", caption: "Startup Summit GB", slug: "startup-summit-2025-gb" },
  { src: "/images/projects/akdn-mou-serena/event-03.jpg", caption: "AKDN MoU signing", slug: "akdn-mou-serena" },
];

const chapters: { category: Category; title: string; line: string }[] = [
  { category: "Weddings", title: "Weddings", line: "Mehndis, baraats and walimas, dressed in flowers, light and a lot of love." },
  { category: "Commercial", title: "Commercial Events", line: "Expo booths, brand activations and festivals that pull a crowd." },
  { category: "Corporate", title: "Corporate Events", line: "Summits, signings and ceremonies that run on time and look the part." },
];

const featuredAspects = ["aspect-[4/5]", "aspect-[4/3]", "aspect-[3/4]", "aspect-[16/11]", "aspect-[4/5]"];
const featuredWidths = ["w-[78vw] sm:w-[26rem] lg:w-[30vw]", "w-[86vw] sm:w-[34rem] lg:w-[40vw]", "w-[74vw] sm:w-[24rem] lg:w-[26vw]", "w-[86vw] sm:w-[34rem] lg:w-[42vw]", "w-[78vw] sm:w-[26rem] lg:w-[30vw]"];

export default function HomePage() {
  const reel = heroShots.map((s) => ({
    image: imageInfo(s.src),
    alt: altFor(s.src, s.caption, 1),
    caption: s.caption,
    href: `/work/${s.slug}`,
  }));
  const michelin = getProject("michelin-expo-lahore")!;
  const pair = michelin.comparisons![0];
  const teamInfos = Object.fromEntries(team.map((m) => [m.photo, imageInfo(m.photo)]));
  const featured = featuredProjects.slice(0, 5);

  return (
    <>
      {/* 1. Hero */}
      <Hero reel={reel} />

      <Tapes
        a={services.map((s) => s.title)}
        b={["Events", "Marketing", "Experiences", "All Under One Roof"]}
      />

      {/* About */}
      <AboutIntro />

      {/* 2. Clients */}
      <section aria-labelledby="clients-title" className="light relative pb-16 pt-24 md:pt-32">
        <div className="shell mb-12 grid items-end gap-6 md:grid-cols-[1fr_auto]">
          <SplitText
            id="clients-title"
            text="Organizations that placed their *trust* in us…"
            className="display max-w-4xl text-5xl sm:text-6xl lg:text-7xl"
          />
          <p className="label text-ink/60">
            <Counter to={clients.length} /> clients &amp; counting
          </p>
        </div>
        <LogoMarquee />
      </section>

      {/* 3. Showreel */}
      <Showreel />

      {/* Latest event */}
      <LatestEvent />

      {/* 4. What we do best */}
      <section id="services" data-nav="/services" className="relative pb-24 md:pb-32">
        <div className="shell">
          <SectionHeading
            index="01"
            kicker="Services"
            title="What we do *best?*"
            intro="Seven services under one roof, so your event, your brand and your campaign all come from the same sketchbook."
          />
          <ServiceStack items={services.map((s) => ({ service: s, image: imageInfo(s.photo) }))} />
        </div>
      </section>

      {/* 5. Featured work */}
      <section id="work" data-nav="/work" aria-labelledby="featured-title" className="relative border-t border-line">
        <HorizontalScroll
          className="pt-20 lg:pt-0"
          header={
            <div className="shell mb-10 flex flex-wrap items-end justify-between gap-6">
              <SectionHeading index="02" kicker="Selected projects" id="featured-title" title="Featured *work*" className="mb-0 md:mb-0" />
              <Link href="/work" className="btn btn-line text-bone">
                <span>See all {projects.length} projects</span>
              </Link>
            </div>
          }
          trackClassName="items-start"
        >
          {featured.map((p, i) => (
            <div key={p.slug} className={cn("shrink-0 snap-start", featuredWidths[i], i % 2 === 1 && "lg:pt-16")}>
              <ProjectCard
                project={p}
                index={i}
                aspect={featuredAspects[i]}
                size="lg"
                sizes="(min-width: 1024px) 40vw, 85vw"
              />
            </div>
          ))}
          <Link
            href="/work"
            data-cursor="All work"
            className="group flex aspect-square w-[70vw] shrink-0 snap-start flex-col justify-between rounded-[1.5rem] border border-line p-8 transition-colors hover:bg-hot hover:text-ink sm:w-[22rem] lg:w-[24vw]"
          >
            <span className="label">See all {projects.length} projects</span>
            <span className="display text-7xl transition-transform duration-500 group-hover:-rotate-45">→</span>
          </Link>
        </HorizontalScroll>
      </section>

      {/* 6. Vision → Execution */}
      <section className="relative overflow-hidden border-t border-line py-24 md:py-32">
        <div className="shell grid items-center gap-12 lg:grid-cols-[1fr_1.6fr]">
          <div>
            <SectionHeading
              index="03"
              kicker="Vision → Execution"
              title="We *sketch* it. Then we *build* it."
              titleClassName="lg:text-7xl"
              className="mb-6 md:mb-8"
            />
            <Reveal>
              <p className="text-lg leading-relaxed text-bone-soft">
                Every project starts as a 3D vision you can walk around in before a single nail goes in. Drag the
                slider to see the MICHELIN booth we designed for Pak Punjab Tyres, then the real thing at Expo
                Center Lahore.
              </p>
              <Link href={`/work/${michelin.slug}`} className="btn btn-hot mt-8">
                <span>See the full case study</span>
              </Link>
            </Reveal>
          </div>
          <VisionExecution
            vision={imageInfo(pair.vision)}
            execution={imageInfo(pair.execution)}
            visionAlt={altFor(pair.vision, michelin.title, 1)}
            executionAlt={altFor(pair.execution, michelin.title, 2)}
            sizes="(min-width: 1024px) 60vw, 100vw"
          />
        </div>
      </section>

      {/* 7. Chapters */}
      <section aria-labelledby="chapters-title" className="relative border-t border-line py-24 md:py-32">
        <div className="shell">
          <SectionHeading
            index="04"
            kicker="Chapters"
            id="chapters-title"
            title="Pick a *chapter*"
            intro="Every event type gets its own page in our notebook."
          />
          <HoverList
            rows={chapters.map((c, i) => {
              const list = projects.filter((p) => p.category === c.category);
              const cover = list[0];
              return {
                href: `/work?category=${categorySlug(c.category)}`,
                kicker: String(i + 1).padStart(2, "0"),
                title: c.title,
                line: c.line,
                meta: `${list.length} ${list.length === 1 ? "project" : "projects"}`,
                image: imageInfo(cover.cover),
                alt: cover.coverAlt,
              };
            })}
          />
        </div>
      </section>

      <MerchTeaser index="05" />

      {/* 8. Why choose us */}
      <section className="light relative overflow-hidden py-24 md:py-32">
        <div className="shell">
          <SectionHeading index="06" kicker="Why us" title="Why choose *us?*" />
          <ul className="grid border-t border-line md:grid-cols-3">
            {whyUs.map((w, i) => (
              <li key={w.title} className="group relative border-b border-line py-10 md:border-b-0 md:border-r md:px-8 md:first:pl-0 md:last:border-r-0">
                <Reveal delay={i * 0.12}>
                  <span className="display block text-[7rem] leading-none text-ink/10 transition-colors duration-500 group-hover:text-hot sm:text-[9rem]">
                    <Counter to={i + 1} />
                  </span>
                  <h3 className="display mt-4 text-4xl">{w.title}</h3>
                  <p className="mt-4 max-w-sm text-ink/70">{w.text}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 9. Process teaser */}
      <section id="process" data-nav="/process" aria-labelledby="process-title" className="grid-bg relative overflow-hidden py-24 md:py-32">
        <div className="shell">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              index="07"
              kicker="Process"
              id="process-title"
              title="Our *workflow*"
              intro="Eleven steps from first chai to final archive."
              className="mb-0 md:mb-0"
            />
            <Magnetic>
              <Link href="/process" className="btn btn-line text-bone">
                <span>Walk through the process</span>
              </Link>
            </Magnetic>
          </div>
          <ProcessPath steps={processSteps} variant="compact" className="mt-16" />
        </div>
      </section>

      {/* 10. Team teaser */}
      <section data-nav="/about" className="relative overflow-hidden border-t border-line py-24 md:py-32">
        <div className="shell mb-14 flex flex-wrap items-end justify-between gap-6">
          <SectionHeading index="08" kicker="The crew" title="Rest assured, you're in *good hands.*" className="mb-0 max-w-4xl md:mb-0" />
          <Link href="/about#team" className="btn btn-line text-bone">
            <span>Meet the team</span>
          </Link>
        </div>
        <TeamTimeline infos={teamInfos} />
      </section>

      <BlogTeaser index="09" />

      <Faq faqs={homeFaqs} />

      <ContactTeaser index="10" />

      {/* 11. CTA */}
      <CtaBand />
    </>
  );
}
