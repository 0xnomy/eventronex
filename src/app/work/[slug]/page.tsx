import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { categorySlug, getProject, projects, type Project } from "@/content/projects";
import { altFor } from "@/content/alts";
import { imageInfo } from "@/lib/images";
import { JsonLd, pageMetadata, projectJsonLd } from "@/lib/seo";
import { cn } from "@/lib/cn";
import { Img } from "@/components/Img";
import { BrushTag } from "@/components/BrushTag";
import { Highlight } from "@/components/Highlight";
import { Doodle } from "@/components/Doodle";
import { Gallery, type GalleryItem } from "@/components/Gallery";
import { VisionExecution } from "@/components/VisionExecution";
import { LowPolyBackground } from "@/components/LowPolyBackground";
import { NotebookSection } from "@/components/NotebookSection";
import { CtaBand } from "@/components/CtaBand";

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
    <div>
      <dt className="font-punch text-xs font-extrabold uppercase tracking-[0.14em] text-ink-soft">{label}</dt>
      <dd className="mt-1 font-medium">{children}</dd>
    </div>
  );
}

function Block({ title, rotate = -2, children, className }: { title: string; rotate?: number; children: React.ReactNode; className?: string }) {
  return (
    <section className={cn("py-16 md:py-20", className)}>
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <h2 className="mb-10 text-2xl sm:text-3xl">
          <Highlight rotate={rotate}>{title}</Highlight>
        </h2>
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

  return (
    <>
      <JsonLd data={projectJsonLd(p)} />

      {/* Hero */}
      <section className="relative overflow-hidden pb-10 pt-8 md:pt-12">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <nav aria-label="Breadcrumb" className="mb-6 text-sm text-ink-soft">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/work" className="link-underline">
                  Work
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li>
                <Link href={`/work?category=${categorySlug(p.category)}`} className="link-underline">
                  {p.category}
                </Link>
              </li>
            </ol>
          </nav>
          <div className="polaroid relative -rotate-[0.6deg] pb-[0.6rem]">
            <div className="relative aspect-[4/3] overflow-hidden bg-ink/10 sm:aspect-[16/9] lg:aspect-[21/9]">
              <Img src={p.cover} alt={p.coverAlt} fill priority sizes="(min-width: 1280px) 1240px, 100vw" className="object-cover" />
            </div>
          </div>
          <div className="relative z-10 -mt-8 ml-2 sm:-mt-12 sm:ml-8">
            <BrushTag as="h1" color={p.brush ?? "purple"} rotate={-2} className="max-w-full text-3xl sm:text-5xl lg:text-6xl">
              {p.title}
            </BrushTag>
          </div>
        </div>
      </section>

      {/* Meta + summary */}
      <section className="pb-16">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[1fr_1.4fr]">
          <dl className="grid grid-cols-2 gap-6 self-start rounded-lg border-2 border-ink/15 bg-white p-6 sm:grid-cols-3 lg:grid-cols-2">
            {p.client && <MetaItem label="Client">{p.client}</MetaItem>}
            {p.partners?.length ? <MetaItem label="Partners">{p.partners.join(", ")}</MetaItem> : null}
            {place && <MetaItem label={p.venue ? "Venue" : "City"}>{place}</MetaItem>}
            {p.year && <MetaItem label="Year">{p.year}</MetaItem>}
            <MetaItem label="Category">{p.category}</MetaItem>
          </dl>
          <div>
            {p.tagline && <p className="hand-title text-3xl text-brush-purple sm:text-4xl">“{p.tagline}”</p>}
            <p className="mt-4 text-xl leading-relaxed">{p.summary}</p>
          </div>
        </div>
      </section>

      {/* What we did */}
      <NotebookSection aria-labelledby="scope-title" className="py-16 md:py-20">
        <h2 id="scope-title" className="hand-title relative mb-10 inline-block text-5xl sm:text-6xl">
          What we did
          <Doodle name="underline" strokeWidth={4} className="absolute -bottom-3 left-0 h-5 w-full" />
        </h2>
        <ul className="grid gap-x-12 gap-y-5 md:grid-cols-2">
          {p.whatWeDid.map((w, i) => (
            <li key={w} className="flex gap-4 text-lg">
              <Doodle name="tick" color="var(--logo-coral)" strokeWidth={5} delay={i * 0.1} className="mt-1 h-6 w-7 shrink-0" />
              <span>{w}</span>
            </li>
          ))}
        </ul>
      </NotebookSection>

      {/* Vision → Execution */}
      {p.comparisons?.length ? (
        <LowPolyBackground soft className="py-16 md:py-24">
          <div className="mb-10 flex flex-wrap items-center gap-4">
            <h2 className="hand-title text-5xl sm:text-6xl">We sketched it. Then we built it.</h2>
          </div>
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
          <p className="mt-6 text-center text-sm text-ink-soft">Drag the handle, or focus it and use the arrow keys.</p>
        </LowPolyBackground>
      ) : null}

      {visionRest.length > 0 && (
        <Block title={p.slug === "startup-summit-2025-gb" ? "Layout Vision" : "Vision"} rotate={-3}>
          <Gallery label="3D renders and concepts" items={items(p, visionRest)} />
        </Block>
      )}

      {executionRest.length > 0 && (
        <Block title="Execution" rotate={2}>
          <Gallery label="Photos of the finished event" items={items(p, executionRest)} />
        </Block>
      )}

      {p.collateral?.length ? (
        <NotebookSection aria-label="Designs collateral" className="py-16 md:py-20">
          <h2 className="mb-10 text-2xl sm:text-3xl">
            <Highlight rotate={-2}>Designs Collateral</Highlight>
          </h2>
          <Gallery label="Printed and digital designs" variant="polaroid" items={items(p, p.collateral)} />
        </NotebookSection>
      ) : null}

      {p.gallery.length > 0 && (
        <Block title="Gallery" rotate={-1}>
          <Gallery label={`${p.title} photo gallery`} items={items(p, p.gallery)} />
        </Block>
      )}

      {p.links?.length ? (
        <section className="pb-16">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <h2 className="hand-title mb-6 text-4xl">See it in motion</h2>
            <ul className="flex flex-wrap gap-4">
              {p.links.map((l) => (
                <li key={l.href}>
                  <a href={l.href} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                    {l.label}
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
      <section className="border-t-2 border-ink/10 py-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Link href={`/work/${next.slug}`} className="group grid items-center gap-8 md:grid-cols-[1fr_1.2fr]">
            <div>
              <p className="font-punch text-sm font-extrabold uppercase tracking-[0.18em] text-ink-soft">Next project</p>
              <p className="hand-title mt-3 text-4xl sm:text-5xl">
                {next.shortTitle ?? next.title}
                <Doodle name="arrow" strokeWidth={7} className="ml-4 inline-block h-6 w-14 align-middle transition-transform group-hover:translate-x-2" />
              </p>
            </div>
            <div className="polaroid rotate-1 pb-[0.6rem] transition-transform group-hover:-rotate-1">
              <div className="relative aspect-[16/9] overflow-hidden">
                <Img src={next.cover} alt={next.coverAlt} fill sizes="(min-width: 768px) 55vw, 100vw" className="object-cover" />
              </div>
            </div>
          </Link>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
