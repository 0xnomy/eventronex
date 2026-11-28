import Link from "next/link";
import { site, waHref, whatsappHref } from "@/content/site";
import { merchItems } from "@/content/merchandise";
import { sortedBlogPosts } from "@/content/blog";
import { getProject } from "@/content/projects";
import { VideoReels } from "../VideoReels";
import { SplitText } from "../fx/SplitText";
import { Img } from "../Img";
import { SectionHeading } from "../SectionHeading";
import { WhatsAppIcon } from "../WhatsAppFab";
import { Magnetic, Reveal } from "../fx/Motion";
import { Scramble } from "../fx/Scramble";
import { ScrollLit } from "./ScrollLit";

const dateFmt = (iso: string) =>
  new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });

/* ---------------------------------------------------------------- About */

export function AboutIntro() {
  return (
    <section id="about" data-nav="/about" aria-label="About EventroneX" className="relative py-24 md:py-36">
      <div className="shell">
        <div className="mb-10 flex items-center gap-3 text-bone-soft">
          <span className="h-2 w-2 rounded-full bg-hot" />
          <Scramble text="About EventroneX" />
        </div>
        <ScrollLit text={site.aboutShort} className="text-[1.55rem] font-medium leading-[1.22] tracking-tight sm:text-3xl md:hidden" />
        <ScrollLit text={site.about} className="hidden max-w-6xl text-4xl font-medium leading-[1.2] tracking-tight md:block lg:text-5xl" />
        <div className="mt-12 flex flex-wrap gap-3">
          <Link href="/about" className="btn btn-line text-bone">
            <span>About us →</span>
          </Link>
          <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="btn btn-hot">
            <WhatsAppIcon className="h-4 w-4" />
            <span>Get a quote</span>
          </a>
        </div>
      </div>
    </section>
  );
}

/* --------------------------------------------------------- Just wrapped */

export function LatestEvent() {
  const p = getProject("pakwheels-auto-show-2026-leao-tire");
  if (!p?.videos) return null;
  return (
    <section aria-labelledby="latest-title" className="relative overflow-hidden border-t border-line py-24 md:py-32">
      <div className="shell">
        <div className="mb-8 flex flex-wrap items-center gap-3">
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-hot opacity-75" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-hot" />
          </span>
          <Scramble text="Just wrapped · November 2026 · Expo Center Lahore" className="text-bone-soft" />
        </div>
        <div className="grid items-end gap-8 lg:grid-cols-[1.4fr_1fr]">
          <SplitText id="latest-title" text="PakWheels Auto Show 2026 × *Leao Tire*" className="display text-5xl sm:text-7xl lg:text-8xl" />
          <Reveal>
            <p className="text-lg leading-relaxed text-bone-soft">{p.summary}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href={`/work/${p.slug}`} className="btn btn-bone">
                <span>See the case study →</span>
              </Link>
              <a
                href={waHref(`Hi EventroneX! I saw your ${p.shortTitle} booth for Leao Tire. I'd like a quote for an exhibition booth.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-hot"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>Get a booth quote</span>
              </a>
            </div>
          </Reveal>
        </div>
        <VideoReels reels={p.videos} className="mt-14" />
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- Merch */

export function MerchTeaser({ index }: { index: string }) {
  const items = merchItems.slice(0, 4);
  return (
    <section id="merch" data-nav="/merchandise" aria-labelledby="merch-title" className="relative overflow-hidden border-t border-line py-24 md:py-32">
      <div className="shell flex flex-wrap items-end justify-between gap-6">
        <SectionHeading
          index={index}
          kicker="Merch"
          id="merch-title"
          title="Merch people *actually keep*"
          intro="Branded corporate goodies, promotional merchandise, customized gift boxes, welcome kits, employee gifts, event giveaways and personalized merchandise, designed to showcase your brand and leave a lasting impression."
          className="mb-0 md:mb-0"
        />
        <Link href="/merchandise" className="btn btn-line text-bone">
          <span>See the catalogue →</span>
        </Link>
      </div>
      <ul className="no-scrollbar mt-14 flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain px-5 pb-2 sm:px-8 lg:grid lg:grid-cols-4 lg:overflow-visible xl:px-12">
        {items.map((m, i) => (
          <li key={m.slug} className="w-[78vw] shrink-0 snap-start scroll-ml-5 sm:w-80 lg:w-auto">
            <Reveal delay={i * 0.08} className="group h-full">
              <article className="flex h-full flex-col overflow-hidden rounded-[1.5rem] border border-line bg-ink-2 transition-colors duration-500 hover:border-hot">
                <div className="relative aspect-square overflow-hidden">
                  <Img
                    src={m.photo}
                    alt={m.photoAlt}
                    fill
                    sizes="(min-width: 1024px) 25vw, 80vw"
                    className="object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-110"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="display text-2xl transition-colors group-hover:text-hot">{m.name}</h3>
                  <p className="mt-2 line-clamp-3 flex-1 text-sm text-bone-soft">{m.blurb}</p>
                  <a
                    href={waHref(`Hi EventroneX! I'd like a quote for the "${m.name}".`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-hot mt-5 min-h-11 w-full py-2.5"
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                    <span>Ask for a quote</span>
                  </a>
                </div>
              </article>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ----------------------------------------------------------------- Blog */

export function BlogTeaser({ index }: { index: string }) {
  const posts = sortedBlogPosts.slice(0, 3);
  return (
    <section id="blog" data-nav="/blog" aria-labelledby="blog-title" className="relative border-t border-line py-24 md:py-32">
      <div className="shell">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            index={index}
            kicker="Blog"
            id="blog-title"
            title="Notes from the *notebook*"
            intro="Guides and ideas on planning events, running campaigns and branding merchandise, from the team behind them."
            className="mb-0 md:mb-0"
          />
          <Link href="/blog" className="btn btn-line text-bone">
            <span>All articles →</span>
          </Link>
        </div>
        <ul className="mt-14 grid gap-8 md:grid-cols-3">
          {posts.map((post, i) => (
            <li key={post.slug}>
              <Reveal delay={i * 0.1}>
                <Link href={`/blog/${post.slug}`} data-cursor="Read" className="group block">
                  <div className="relative aspect-[16/10] overflow-hidden rounded-xl">
                    <Img
                      src={post.cover}
                      alt={post.coverAlt}
                      fill
                      sizes="(min-width: 768px) 33vw, 100vw"
                      className="object-cover grayscale transition-[transform,filter] duration-700 group-hover:scale-110 group-hover:grayscale-0"
                    />
                  </div>
                  <p className="label mt-5 text-bone-soft">
                    {post.category} · {dateFmt(post.date)} · {post.readMins} min read
                  </p>
                  <h3 className="display mt-3 text-3xl transition-colors group-hover:text-hot">{post.title}</h3>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------- Contact */

export function ContactTeaser({ index }: { index: string }) {
  return (
    <section id="contact" data-nav="/contact" aria-labelledby="contact-title" className="light relative py-24 md:py-32">
      <div className="shell grid gap-12 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <SectionHeading
            index={index}
            kicker="Contact"
            id="contact-title"
            title="Contact *Us*"
            intro="The quickest way to a quote is WhatsApp. Message us and talk directly to our events team."
            className="mb-10 md:mb-10"
          />
          <Magnetic>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="Chat"
              className="btn btn-ink px-8 py-5"
            >
              <WhatsAppIcon className="h-6 w-6" />
              <span>Chat on WhatsApp now</span>
            </a>
          </Magnetic>
          <ul className="mt-6 flex flex-wrap gap-2">
            {site.phones.map((p) => (
              <li key={p.tel}>
                <a href={waHref(site.whatsapp.message, p.tel)} target="_blank" rel="noopener noreferrer" className="btn btn-line min-h-11 py-2.5">
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>{p.display}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <ul className="border-t border-line">
          {site.offices.map((o, i) => (
            <li key={o.city} className="border-b border-line">
              <Reveal delay={i * 0.1} y={20}>
                <Link href="/contact" className="group flex items-start justify-between gap-6 py-6">
                  <div>
                    <p className="display text-3xl transition-colors group-hover:text-hot sm:text-4xl">{o.label}</p>
                    <p className="mt-2 text-sm text-ink/70">{o.address.join(", ")}</p>
                  </div>
                  <span aria-hidden className="mt-2 text-2xl transition-transform group-hover:-rotate-45">
                    →
                  </span>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
