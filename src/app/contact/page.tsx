import { site, waHref, whatsappHref } from "@/content/site";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/PageHero";
import { WhatsAppIcon } from "@/components/WhatsAppFab";
import { SplitText } from "@/components/fx/SplitText";
import { Magnetic, Reveal } from "@/components/fx/Motion";

export const metadata = pageMetadata({
  title: "Contact EventroneX: Event Planners in Islamabad, Lahore & Karachi",
  description:
    "Chat with EventroneX on WhatsApp for a quote on your corporate event, conference, brand activation, marketing campaign or corporate gifts in Lahore, Karachi, Islamabad or anywhere in Pakistan. +92 348 5139418.",
  path: "/contact",
});

const waLink = (tel: string) => waHref(site.whatsapp.message, tel);

const steps = [
  "Tap the button to open WhatsApp",
  "Tell us your event type, date, city and guest count",
  "Get the best quote in the market from our team",
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        kicker="Contact"
        title="Contact *Us*"
        intro="The quickest way to a quote is WhatsApp. Message us and talk directly to our events team."
        marquee="Say hello"
      />

      <section className="relative py-20 md:py-28">
        <div className="shell grid gap-10 lg:grid-cols-[1.5fr_1fr]">
          <section aria-labelledby="quote-title" className="hot relative overflow-hidden rounded-[1.75rem] p-7 sm:p-12">
            <SplitText id="quote-title" text="Get a quote on *WhatsApp*" className="display text-5xl sm:text-7xl" accentClassName="serif-i" />
            <p className="mt-6 max-w-xl text-lg text-ink/80">
              Corporate events, conferences, brand activations, digital campaigns, branding or customized merchandise
              and corporate gifts: tell us what you have in mind and we&apos;ll put together the best quote in the market.
            </p>

            <ol className="mt-10 border-t border-ink/20">
              {steps.map((s, i) => (
                <li key={s}>
                  <Reveal delay={i * 0.1} y={20} className="flex items-center gap-5 border-b border-ink/20 py-5 text-lg">
                    <span className="display text-4xl">0{i + 1}</span>
                    <span>{s}</span>
                  </Reveal>
                </li>
              ))}
            </ol>

            <Magnetic className="mt-10">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="Chat"
                className="btn btn-ink px-8 py-5 text-sm"
              >
                <WhatsAppIcon className="h-6 w-6" />
                <span>Chat on WhatsApp now</span>
              </a>
            </Magnetic>

            <div className="mt-12 border-t border-ink/20 pt-6">
              <p className="font-semibold">Or WhatsApp either number directly:</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {site.phones.map((p) => (
                  <li key={p.tel}>
                    <a href={waLink(p.tel)} target="_blank" rel="noopener noreferrer" className="btn btn-line min-h-0 py-2.5">
                      <WhatsAppIcon className="h-4 w-4" />
                      <span>{p.display}</span>
                    </a>
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-sm text-ink/75">
                Prefer email?{" "}
                <a href={`mailto:${site.email}`} className="font-semibold underline underline-offset-4">
                  {site.email}
                </a>
              </p>
            </div>
          </section>

          <aside aria-label="Our offices" className="space-y-4">
            {site.offices.map((o, i) => (
              <Reveal key={o.city} delay={i * 0.12}>
                <address className="group relative overflow-hidden rounded-[1.5rem] border border-line p-7 not-italic">
                  <span aria-hidden className="absolute inset-0 origin-bottom scale-y-0 bg-bone transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-y-100" />
                  <div className="relative transition-colors duration-300 group-hover:text-ink">
                    <h2 className="display text-4xl">{o.label}</h2>
                    <p className="mt-4 leading-relaxed opacity-80">
                      {o.address.map((l) => (
                        <span key={l} className="block">
                          {l}
                        </span>
                      ))}
                    </p>
                    <a
                      href={o.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="label mt-3 inline-flex min-h-11 items-center gap-1 text-hot"
                    >
                      Open in Google Maps <span aria-hidden>↗</span>
                      <span className="sr-only">(opens in a new tab)</span>
                    </a>
                  </div>
                </address>
              </Reveal>
            ))}
          </aside>
        </div>
      </section>
    </>
  );
}
