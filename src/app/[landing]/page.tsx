import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getLanding, landings } from "@/content/landing";
import { getProject } from "@/content/projects";
import { site, waHref } from "@/content/site";
import { absoluteUrl, breadcrumbJsonLd, JsonLd, orgId, pageMetadata } from "@/lib/seo";
import { Faq } from "@/components/Faq";
import { PageHero } from "@/components/PageHero";
import { ProjectCard } from "@/components/ProjectCard";
import { CtaBand } from "@/components/CtaBand";
import { WhatsAppIcon } from "@/components/WhatsAppFab";
import { SplitText } from "@/components/fx/SplitText";
import { Magnetic, Reveal } from "@/components/fx/Motion";

type Params = { params: Promise<{ landing: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return landings.map((l) => ({ landing: l.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const l = getLanding((await params).landing);
  if (!l) return {};
  return pageMetadata({ title: l.title, description: l.description, path: `/${l.slug}` });
}

export default async function LandingPage({ params }: Params) {
  const l = getLanding((await params).landing);
  if (!l) notFound();
  const office = l.office ? site.offices.find((o) => o.city === l.office) : undefined;
  const work = l.projects.map(getProject).filter((p) => p !== undefined);
  const others = landings.filter((x) => x.slug !== l.slug);
  const url = absoluteUrl(`/${l.slug}`);

  const service = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}#service`,
    name: l.title,
    serviceType: l.kind === "city" ? "Event management" : l.kicker,
    description: l.description,
    url,
    provider: { "@id": orgId },
    areaServed: office
      ? { "@type": "City", name: office.city === "Rawalpindi" ? "Islamabad" : office.city }
      : ["Islamabad", "Rawalpindi", "Lahore", "Karachi"].map((name) => ({ "@type": "City", name })),
    offers: { "@type": "Offer", url: waHref(l.whatsapp), availability: "https://schema.org/InStock", priceCurrency: "PKR" },
  };

  return (
    <>
      <JsonLd data={service} />
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: l.linkLabel, path: `/${l.slug}` }])} />

      <PageHero kicker={l.kicker} title={l.h1} intro={l.intro} marquee={l.linkLabel}>
        <div className="flex flex-wrap gap-3">
          <Magnetic>
            <a href={waHref(l.whatsapp)} target="_blank" rel="noopener noreferrer" className="btn btn-hot" data-cursor="Chat">
              <WhatsAppIcon className="h-5 w-5" />
              <span>Get a quote on WhatsApp</span>
            </a>
          </Magnetic>
          <Link href="/work" className="btn btn-line text-bone">
            <span>See our work</span>
          </Link>
        </div>
      </PageHero>

      {l.sections.map((s, i) => (
        <section key={s.heading} className={i % 2 ? "light py-20 md:py-28" : "py-20 md:py-28"}>
          <div className="shell grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
            <div>
              <span className="label text-hot">({String(i + 1).padStart(2, "0")})</span>
              <SplitText as="h2" text={s.heading} className="display mt-4 text-5xl sm:text-6xl" />
            </div>
            <div>
              <Reveal>
                <p className="text-lg leading-relaxed opacity-80 sm:text-xl">{s.body}</p>
              </Reveal>
              {s.points && (
                <ul className="mt-8 border-t border-line">
                  {s.points.map((pt, j) => (
                    <li key={pt}>
                      <Reveal delay={j * 0.04} y={16} className="flex gap-5 border-b border-line py-4">
                        <span className="label mt-1 w-6 shrink-0 text-hot">{String(j + 1).padStart(2, "0")}</span>
                        <span className="text-lg">{pt}</span>
                      </Reveal>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </section>
      ))}

      {work.length > 0 && (
        <section className="border-t border-line py-20 md:py-28">
          <div className="shell">
            <SplitText as="h2" text="Proof, not *promises*" className="display mb-12 text-5xl sm:text-7xl" />
            <div className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
              {work.map((p, i) => (
                <ProjectCard key={p.slug} project={p} index={i} aspect="aspect-[4/5]" sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" />
              ))}
            </div>
          </div>
        </section>
      )}

      {office && (
        <section className="grid-bg border-t border-line py-20 md:py-28">
          <div className="shell grid items-center gap-10 lg:grid-cols-2">
            <div>
              <span className="label text-hot">Visit or message us</span>
              <h2 className="display mt-4 text-5xl sm:text-6xl">{office.label} office</h2>
              <address className="mt-6 text-lg not-italic leading-relaxed text-bone-soft">
                {office.address.map((a) => (
                  <span key={a} className="block">
                    {a}
                  </span>
                ))}
              </address>
            </div>
            <div className="flex flex-wrap gap-3 lg:justify-end">
              <a href={waHref(l.whatsapp)} target="_blank" rel="noopener noreferrer" className="btn btn-hot">
                <WhatsAppIcon className="h-5 w-5" />
                <span>WhatsApp our team</span>
              </a>
              <a href={office.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-line text-bone">
                <span>Open in Google Maps ↗</span>
              </a>
            </div>
          </div>
        </section>
      )}

      <Faq faqs={l.faqs} />

      <nav aria-label="More from EventroneX" className="border-t border-line py-14">
        <div className="shell">
          <p className="label text-bone-soft">Also see</p>
          <ul className="mt-5 flex flex-wrap gap-2">
            {others.map((o) => (
              <li key={o.slug}>
                <Link href={`/${o.slug}`} className="btn btn-line min-h-11 py-2.5 text-bone">
                  <span>{o.linkLabel}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      <CtaBand message={l.whatsapp} />
    </>
  );
}
