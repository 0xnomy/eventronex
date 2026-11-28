import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { categorySlug, getProject, projects, type Project } from "@/content/projects";
import { altFor } from "@/content/alts";
import { imageInfo } from "@/lib/images";
import { waHref } from "@/content/site";
import { WhatsAppIcon } from "@/components/WhatsAppFab";
import { breadcrumbJsonLd, JsonLd, pageMetadata, projectJsonLd } from "@/lib/seo";
import { cn } from "@/lib/cn";
import { Img } from "@/components/Img";
import { Gallery, type GalleryItem } from "@/components/Gallery";
import { VisionExecution } from "@/components/VisionExecution";
import { CtaBand } from "@/components/CtaBand";
import { VideoReels } from "@/components/VideoReels";
import { SplitText } from "@/components/fx/SplitText";
import { Scramble } from "@/components/fx/Scramble";
import { Parallax, Reveal } from "@/components/fx/Motion";

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  const where = p.city ? ` in ${p.city}` : "";
  return pageMetadata({
    title: `${p.title}`,
    description: `${p.summary.split(". ")[0]}. A ${p.category.toLowerCase()} project by EventroneX${where}.`,
    path: `/work/${p.slug}`,
  });
}

function items(p: Project, list: string[] | undefined, offset = 0): GalleryItem[] {
  return (list ?? []).map((src, i) => ({ image: imageInfo(src), alt: altFor(src, p.title, offset + i + 1) }));
}

function MetaItem({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="border-t border-line pt-4">
      <dt className="label text-bone-soft">{label}</dt>
      <dd className="mt-2 font-medium">{children}</dd>
    </div>
  );
}

function BlockHead({ title, index, id }: { title: string; index: string; id?: string }) {
  return (
    <div className="mb-12 flex items-end justify-between gap-6">
      <SplitText id={id} text={title} className="display max-w-5xl text-5xl sm:text-7xl" />
      <span className="label shrink-0 text-hot">({index})</span>
    </div>
  );
}

function Block({ title, index, children, className }: { title: string; index: string; children: React.ReactNode; className?: string }) {
  return (
    <section className={cn("border-t border-line py-20 md:py-28", className)}>
      <div className="shell">
        <BlockHead title={title} index={index} />
        {children}
      </div>
    </section>
  );
}

export default async function CaseStudyPage({ params }: Params) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();

  const idx = projects.findIndex((x) => x.slug === p.slug);
  const next = projects[(idx + 1) % projects.length];
  const compared = new Set((p.comparisons ?? []).flatMap((c) => [c.vision, c.execution]));
  const visionRest = (p.vision ?? []).filter((v) => !compared.has(v));
  const executionRest = (p.execution ?? []).filter((v) => !compared.has(v));
  const place = [p.venue, p.city].filter(Boolean).join(", ");

  // Running section numbers, only for the sections this project actually has.
  const sections = [
    "scope",
    p.videos?.length ? "reels" : null,
    p.comparisons?.length ? "compare" : null,
    visionRest.length ? "vision" : null,
    executionRest.length ? "execution" : null,
    p.collateral?.length ? "collateral" : null,
    p.gallery.length ? "gallery" : null,
  ].filter(Boolean) as string[];
  const num = (key: string) => String(sections.indexOf(key) + 1).padStart(2, "0");

  return (
    <>
      <JsonLd data={projectJsonLd(p)} />
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Work", path: "/work" }, { name: p.title, path: `/work/${p.slug}` }])} />

      {/* Hero */}
      <section className="grid-bg relative overflow-hidden pt-[calc(var(--header-h)+3rem)] md:pt-[calc(var(--header-h)+5rem)]">
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_70%_0%,rgba(255,90,31,0.18),transparent_55%)]" />
        <div className="shell relative">
          <nav aria-label="Breadcrumb" className="mb-8 text-bone-soft">
            <ol className="flex flex-wrap items-center gap-3">
              <li>
                <Link href="/work" className="label link-u">
                  Work
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li>
                <Link href={`/work?category=${categorySlug(p.category)}`} className="label link-u text-hot">
                  {p.category}
                </Link>
              </li>
            </ol>
          </nav>
          <SplitText as="h1" trigger="intro" text={p.title} className="display max-w-6xl text-5xl sm:text-7xl lg:text-[7.5rem]" />
        </div>
        <div className="shell relative mt-12">
          <Reveal variant="clip" delay={0.3}>
            <Parallax amount={70} className="aspect-[4/3] rounded-[1.5rem] sm:aspect-[16/9] lg:aspect-[21/9]">
              <Img src={p.cover} alt={p.coverAlt} fill priority sizes="(min-width: 1280px) 1300px, 100vw" className="object-cover" />
            </Parallax>
          </Reveal>
        </div>
      </section>

      {/* Meta + summary */}
      <section className="py-20 md:py-28">
        <div className="shell grid gap-14 lg:grid-cols-[1fr_1.6fr]">
          <dl className="grid grid-cols-2 gap-6 self-start sm:grid-cols-3 lg:grid-cols-2">
            {p.client && <MetaItem label="Client">{p.client}</MetaItem>}
            {p.partners?.length ? <MetaItem label="Partners">{p.partners.join(", ")}</MetaItem> : null}
            {place && <MetaItem label={p.venue ? "Venue" : "City"}>{place}</MetaItem>}
            {p.year && <MetaItem label="Year">{p.year}</MetaItem>}
            <MetaItem label="Category">{p.category}</MetaItem>
          </dl>
          <div>
            {p.tagline && <p className="serif-i text-4xl text-hot sm:text-5xl">“{p.tagline}”</p>}
            <Reveal>
              <p className="mt-6 text-xl leading-relaxed sm:text-2xl">{p.summary}</p>
              <a
                href={waHref(`Hi EventroneX! I saw your "${p.title}" project and I'd like a quote for something similar.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-hot mt-8"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>Get a quote on WhatsApp</span>
              </a>
            </Reveal>
          </div>
        </div>
      </section>

      {/* What we did */}
      <section aria-labelledby="scope-title" className="light py-20 md:py-28">
        <div className="shell">
          <BlockHead id="scope-title" title="What we *did*" index={num("scope")} />
          <ul className="grid border-t border-line md:grid-cols-2 md:gap-x-12">
            {p.whatWeDid.map((w, i) => (
              <li key={w} className="border-b border-line">
                <Reveal delay={(i % 2) * 0.08} y={20} className="flex gap-5 py-5 text-lg">
                  <span className="label mt-1.5 w-6 shrink-0 text-hot">{String(i + 1).padStart(2, "0")}</span>
                  <span>{w}</span>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {p.videos?.length ? (
        <Block title="Straight from the *show floor*" index={num("reels")}>
          <VideoReels reels={p.videos} />
        </Block>
      ) : null}

      {/* Vision → Execution */}
      {p.comparisons?.length ? (
        <section className="py-20 md:py-28">
          <div className="shell">
            <BlockHead title="We *sketched* it. Then we *built* it." index={num("compare")} />
            <div className={cn("grid gap-14", p.comparisons.length > 1 && "lg:grid-cols-2")}>
              {p.comparisons.map((c, i) => (
                <VisionExecution
                  key={c.vision}
                  vision={imageInfo(c.vision)}
                  execution={imageInfo(c.execution)}
                  visionAlt={altFor(c.vision, p.title, i * 2 + 1)}
                  executionAlt={altFor(c.execution, p.title, i * 2 + 2)}
                  caption={c.caption}
                  sizes={p.comparisons!.length > 1 ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 1280px) 1200px, 100vw"}
                />
              ))}
            </div>
            <p className="label mt-8 text-center text-bone-soft">Drag the handle, or focus it and use the arrow keys.</p>
          </div>
        </section>
      ) : null}

      {visionRest.length > 0 && (
        <Block title={p.slug === "startup-summit-2025-gb" ? "Layout Vision" : "Vision"} index={num("vision")}>
          <Gallery label="3D renders and concepts" items={items(p, visionRest)} />
        </Block>
      )}

      {executionRest.length > 0 && (
        <Block title="Execution" index={num("execution")}>
          <Gallery label="Photos of the finished event" items={items(p, executionRest)} />
        </Block>
      )}

      {p.collateral?.length ? (
        <section aria-label="Designs collateral" className="light py-20 md:py-28">
          <div className="shell">
            <BlockHead title="Designs Collateral" index={num("collateral")} />
            <Gallery label="Printed and digital designs" variant="polaroid" items={items(p, p.collateral)} />
          </div>
        </section>
      ) : null}

      {p.gallery.length > 0 && (
        <Block title="Gallery" index={num("gallery")}>
          <Gallery label={`${p.title} photo gallery`} items={items(p, p.gallery)} />
        </Block>
      )}

      {p.links?.length ? (
        <section className="border-t border-line py-16">
          <div className="shell">
            <h2 className="display mb-8 text-4xl sm:text-5xl">See it in motion</h2>
            <ul className="flex flex-wrap gap-3">
              {p.links.map((l) => (
                <li key={l.href}>
                  <a href={l.href} target="_blank" rel="noopener noreferrer" className="btn btn-line text-bone">
                    <span>{l.label}</span>
                    <span aria-hidden>↗</span>
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      {/* Next project */}
      <section className="border-t border-line">
        <Link href={`/work/${next.slug}`} data-cursor="Next" className="group relative block overflow-hidden">
          <div className="absolute inset-0">
            <Img
              src={next.cover}
              alt={next.coverAlt}
              fill
              sizes="100vw"
              className="object-cover opacity-30 grayscale transition-[opacity,transform,filter] duration-1000 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-105 group-hover:opacity-60 group-hover:grayscale-0"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
          </div>
          <div className="shell relative py-28 md:py-40">
            <Scramble text="Next project" className="text-hot" />
            <p className="display mt-6 max-w-5xl text-6xl transition-transform duration-700 group-hover:translate-x-4 sm:text-8xl lg:text-9xl">
              {next.shortTitle ?? next.title}{" "}
              <span aria-hidden className="inline-block transition-transform duration-500 group-hover:-rotate-45">
                →
              </span>
            </p>
          </div>
        </Link>
      </section>

      <CtaBand message={`Hi EventroneX! I saw your "${p.title}" project and I'd like a quote for something similar.`} />
    </>
  );
}
