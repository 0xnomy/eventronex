import Image from "next/image";
import { site, whatsappHref } from "@/content/site";
import { whyUs } from "@/content/process";
import { pageMetadata } from "@/lib/seo";
import { Img } from "@/components/Img";
import { SectionHeading } from "@/components/SectionHeading";
import { LowPolyBackground } from "@/components/LowPolyBackground";
import { NotebookSection } from "@/components/NotebookSection";
import { Highlight } from "@/components/Highlight";
import { PngDoodle } from "@/components/PngDoodle";
import { PakistanMap } from "@/components/PakistanMap";
import { TeamGrid } from "@/components/TeamTimeline";
import { LogoGrid } from "@/components/LogoMarquee";
import { CtaBand } from "@/components/CtaBand";

export const metadata = pageMetadata({
  title: "About Us: Event Creators in Islamabad, Lahore & Karachi",
  description:
    "Meet EventroneX: a full-service event management and marketing company operating in Islamabad, Lahore and Karachi and serving clients nationwide.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      {/* Story */}
      <LowPolyBackground className="overflow-hidden py-16 md:py-24" inner="relative">
        <div className="grid items-center gap-12 lg:grid-cols-[1.2fr_1fr]">
          <div className="rounded-2xl bg-paper/88 p-6 shadow-xl backdrop-blur-sm sm:p-10">
            <SectionHeading as="h1" title="Hello, we're EventroneX" className="mb-8 md:mb-10" />
            <p className="text-lg leading-relaxed sm:text-xl">{site.about}</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="btn btn-yellow -rotate-1">
                Get a quote on WhatsApp
              </a>
              <a href="#team" className="btn btn-ghost">
                Meet the team
              </a>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-md">
            <div className="polaroid rotate-3 pb-10">
              <div className="relative aspect-[4/5] overflow-hidden">
                <Img
                  src="/images/projects/weddings/event-06.jpg"
                  alt="Mehndi stage with striped orange, pink and yellow drapes under fairy lights"
                  fill
                  priority
                  sizes="(min-width: 1024px) 420px, 90vw"
                  className="object-cover"
                />
              </div>
              <span className="hand-title absolute inset-x-0 bottom-2 text-center text-2xl">every detail, on purpose</span>
            </div>
            <PngDoodle name="flower" className="absolute -bottom-10 -left-12 hidden h-56 w-20 sm:block" />
          </div>
        </div>
      </LowPolyBackground>

      {/* Three cities */}
      <NotebookSection aria-labelledby="cities-title">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading id="cities-title" title="Three cities, nationwide" />
            <p className="text-lg leading-relaxed text-ink-soft">
              Offices in Karachi, Lahore and Rawalpindi/Islamabad mean we know the venues, the vendors and the
              traffic. And when your event is somewhere else in Pakistan, we pack the sketchbook and come to you.
            </p>
            <ul className="mt-8 grid gap-6 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
              {site.offices.map((o, i) => (
                <li key={o.city}>
                  <Highlight rotate={i % 2 ? 2 : -2} className="text-sm">
                    {o.label}
                  </Highlight>
                  <address className="mt-2 text-sm not-italic leading-relaxed">
                    {o.address.map((l) => (
                      <span key={l} className="block">
                        {l}
                      </span>
                    ))}
                  </address>
                </li>
              ))}
            </ul>
          </div>
          <PakistanMap className="mx-auto w-full max-w-xl" />
        </div>
      </NotebookSection>

      {/* Why choose us */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading title="Why choose us?" align="center" doodleColor="var(--brush-purple)" />
          <ul className="grid gap-12 md:grid-cols-3">
            {whyUs.map((w, i) => (
              <li key={w.title} className="text-center">
                <Image src={w.icon} alt="" width={313} height={313} sizes="112px" className="mx-auto h-28 w-28" />
                <h3 className="mt-6 text-xl">
                  <Highlight rotate={i % 2 ? 2 : -2}>{w.title}</Highlight>
                </h3>
                <p className="mx-auto mt-4 max-w-xs text-ink-soft">{w.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Team */}
      <LowPolyBackground soft id="team" aria-labelledby="team-title" className="py-20 md:py-28">
        <SectionHeading id="team-title" title="Our Team" align="center" intro="Rest assured, you're in good hands." />
        <TeamGrid />
      </LowPolyBackground>

      {/* Clients */}
      <NotebookSection aria-labelledby="clients-title">
        <div className="relative">
          <PngDoodle name="clients-stars" className="absolute -top-4 right-0 hidden h-28 w-28 md:block" />
          <SectionHeading id="clients-title" title="Clients" intro="Organizations that placed their trust in us…" />
        </div>
        <LogoGrid />
      </NotebookSection>

      <CtaBand />
    </>
  );
}
