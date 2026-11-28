import { site, whatsappHref } from "@/content/site";
import { whyUs } from "@/content/process";
import { team } from "@/content/team";
import { pageMetadata } from "@/lib/seo";
import { imageInfo } from "@/lib/images";
import { Img } from "@/components/Img";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { PakistanMap } from "@/components/PakistanMap";
import { TeamGrid } from "@/components/TeamTimeline";
import { LogoGrid } from "@/components/LogoMarquee";
import { CtaBand } from "@/components/CtaBand";
import { Counter, Magnetic, Parallax, Reveal } from "@/components/fx/Motion";

export const metadata = pageMetadata({
  title: "About EventroneX: Event Management Company in Islamabad, Lahore & Karachi",
  description:
    "Meet EventroneX: a full-service event management and marketing company operating in Islamabad, Lahore and Karachi and serving clients nationwide.",
  path: "/about",
});

export default function AboutPage() {
  const teamInfos = Object.fromEntries(team.map((m) => [m.photo, imageInfo(m.photo)]));
  return (
    <>
      {/* Story */}
      <PageHero kicker="About" title="Hello, we're *EventroneX*" marquee="Planning Experiences">
        <div className="grid items-end gap-12 lg:grid-cols-[1.3fr_1fr]">
          <Reveal delay={0.5}>
            <p className="text-xl leading-relaxed text-bone sm:text-2xl">{site.about}</p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Magnetic>
                <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="btn btn-hot">
                  <span>Get a quote on WhatsApp</span>
                </a>
              </Magnetic>
              <a href="#team" className="btn btn-line text-bone">
                <span>Meet the team</span>
              </a>
            </div>
          </Reveal>
          <Reveal variant="clip" delay={0.3} className="relative">
            <Parallax amount={40} className="aspect-[4/5] rounded-[1.5rem]">
              <Img
                src="/images/projects/weddings/event-06.jpg"
                alt="Mehndi stage with striped orange, pink and yellow drapes under fairy lights"
                fill
                priority
                sizes="(min-width: 1024px) 40vw, 90vw"
                className="object-cover"
              />
            </Parallax>
            <span className="serif-i absolute -bottom-5 left-6 rotate-[-4deg] rounded-full bg-hot px-5 py-2 text-2xl text-ink">
              every detail, on purpose
            </span>
          </Reveal>
        </div>
      </PageHero>

      {/* Three cities */}
      <section aria-labelledby="cities-title" className="grid-bg relative overflow-hidden py-24 md:py-32">
        <div className="shell grid items-center gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading index="01" kicker="Where" id="cities-title" title="Three cities, *nationwide*" className="mb-8 md:mb-10" />
            <Reveal>
              <p className="text-lg leading-relaxed text-bone-soft">
                Offices in Karachi, Lahore and Rawalpindi/Islamabad mean we know the venues, the vendors and the
                traffic. And when your event is somewhere else in Pakistan, we pack the sketchbook and come to you.
              </p>
            </Reveal>
            <ul className="mt-10 grid gap-6 border-t border-line pt-8 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
              {site.offices.map((o, i) => (
                <li key={o.city}>
                  <Reveal delay={i * 0.1}>
                    <p className="label text-hot">{o.label}</p>
                    <address className="mt-3 text-sm not-italic leading-relaxed">
                      {o.address.map((l) => (
                        <span key={l} className="block">
                          {l}
                        </span>
                      ))}
                    </address>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
          <PakistanMap className="mx-auto w-full max-w-xl" />
        </div>
      </section>

      {/* Why choose us */}
      <section className="light relative py-24 md:py-32">
        <div className="shell">
          <SectionHeading index="02" kicker="Why us" title="Why choose *us?*" />
          <ul className="grid border-t border-line md:grid-cols-3">
            {whyUs.map((w, i) => (
              <li key={w.title} className="group border-b border-line py-10 md:border-b-0 md:border-r md:px-8 md:first:pl-0 md:last:border-r-0">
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

      {/* Team */}
      <section id="team" aria-labelledby="team-title" className="relative py-24 md:py-32">
        <div className="shell">
          <SectionHeading index="03" kicker="The crew" id="team-title" title="Our *Team*" intro="Rest assured, you're in good hands." />
          <TeamGrid infos={teamInfos} />
        </div>
      </section>

      {/* Clients */}
      <section aria-labelledby="clients-title" className="light relative py-24 md:py-32">
        <div className="shell">
          <SectionHeading index="04" kicker="Clients" id="clients-title" title="Clients" intro="Organizations that placed their trust in us…" />
          <LogoGrid />
        </div>
      </section>

      <CtaBand />
    </>
  );
}
