import Link from "next/link";
import { services } from "@/content/services";
import { waHref } from "@/content/site";
import { WhatsAppIcon } from "@/components/WhatsAppFab";
import { getProject } from "@/content/projects";
import { pageMetadata } from "@/lib/seo";
import { cn } from "@/lib/cn";
import { Img } from "@/components/Img";
import { ServiceIcon } from "@/components/ServiceIcon";
import { PageHero } from "@/components/PageHero";
import { CtaBand } from "@/components/CtaBand";
import { SplitText } from "@/components/fx/SplitText";
import { Parallax, Reveal } from "@/components/fx/Motion";

export const metadata = pageMetadata({
  title: "Event Management Services: Corporate Events, Birthdays, Exhibitions & Marketing",
  description:
    "Event management services in Islamabad, Lahore and Karachi: corporate events, conferences, birthday parties, event design and production, exhibition stalls, brand activations, digital marketing and corporate gifts, all in-house.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        kicker="Services"
        title="What we do *best?*"
        intro="We Imagine. We Design. We Execute. Pick one service, or let one team handle the whole show, from the first concept to the final bow."
        marquee="We Imagine. We Design. We Execute."
      >
        <nav aria-label="Services on this page">
          <ul className="flex flex-wrap gap-2">
            {services.map((s, i) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className="btn btn-line min-h-0 py-2 text-bone">
                  <span className="text-hot">{String(i + 1).padStart(2, "0")}</span>
                  <span>{s.title}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </PageHero>

      {services.map((s, i) => {
        const flip = i % 2 === 1;
        const related = s.projects.map(getProject).filter((p) => p !== undefined);
        return (
          <section
            key={s.id}
            id={s.id}
            aria-labelledby={`${s.id}-title`}
            className={cn("relative overflow-hidden border-b border-line py-24 md:py-32", flip && "light")}
          >
            <div className="shell">
              <div className="flex items-start justify-between gap-6">
                <ServiceIcon name={s.icon} />
                <span aria-hidden className="display stroke-text text-[7rem] leading-none opacity-40 sm:text-[11rem]">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <SplitText id={`${s.id}-title`} text={s.title} className="display mt-6 max-w-5xl text-5xl sm:text-7xl lg:text-8xl" />

              <div className="mt-14 grid items-start gap-12 lg:grid-cols-2 lg:gap-20">
                <div className={cn(flip && "lg:order-2")}>
                  <Reveal>
                    <p className="serif-i text-3xl leading-snug sm:text-4xl">{s.blurb}</p>
                  </Reveal>
                  <ul className="mt-10 border-t border-line">
                    {s.items.map((it, j) => (
                      <li key={it}>
                        <Reveal delay={j * 0.05} y={20} className="group flex items-center gap-5 border-b border-line py-4">
                          <span className="label w-8 text-hot">{String(j + 1).padStart(2, "0")}</span>
                          <span className="text-lg transition-transform duration-500 group-hover:translate-x-2">{it}</span>
                        </Reveal>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-10 flex flex-wrap gap-3">
                    <a
                      href={waHref(`Hi EventroneX! I'd like a quote for ${s.title}.`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={cn("btn", flip ? "btn-ink" : "btn-hot")}
                    >
                      <WhatsAppIcon className="h-4 w-4" />
                      <span>Get a quote</span>
                    </a>
                    {s.href && (
                      <Link href={s.href} className="btn btn-line">
                        <span>See the catalogue →</span>
                      </Link>
                    )}
                  </div>
                </div>
                <Reveal variant="clip" className={cn(flip && "lg:order-1")}>
                  <Parallax amount={50} className="aspect-[4/3] rounded-[1.5rem]">
                    <Img src={s.photo} alt={s.photoAlt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
                  </Parallax>
                </Reveal>
              </div>

              {related.length > 0 && (
                <div className="mt-16">
                  <h3 className="label opacity-60">See it in action</h3>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {related.map((p) => (
                      <li key={p.slug}>
                        <Link
                          href={`/work/${p.slug}`}
                          className={cn(
                            "group inline-flex items-center gap-2 rounded-full border px-4 py-2 transition-colors hover:border-hot hover:bg-hot hover:text-ink",
                            flip ? "border-ink/25" : "border-line",
                          )}
                        >
                          <span className="font-display font-bold uppercase [font-variation-settings:'wdth'_80]">{p.shortTitle ?? p.title}</span>
                          <span aria-hidden className="transition-transform group-hover:-rotate-45">→</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </section>
        );
      })}

      <CtaBand />
    </>
  );
}
