import { site, whatsappHref } from "@/content/site";
import { pageMetadata } from "@/lib/seo";
import { LowPolyBackground } from "@/components/LowPolyBackground";
import { SectionHeading } from "@/components/SectionHeading";
import { Highlight } from "@/components/Highlight";
import { Doodle } from "@/components/Doodle";
import { PngDoodle } from "@/components/PngDoodle";
import { WhatsAppIcon } from "@/components/WhatsAppFab";

export const metadata = pageMetadata({
  title: "Contact Us: Get a Quote on WhatsApp",
  description:
    "Chat with EventroneX on WhatsApp for a quote on your corporate event, conference, brand activation, marketing campaign or corporate gifts in Lahore, Karachi, Islamabad or anywhere in Pakistan. +92 348 5139418.",
  path: "/contact",
});

const waLink = (tel: string) =>
  `https://wa.me/${tel.replace(/\D/g, "")}?text=${encodeURIComponent(site.whatsapp.message)}`;

const steps = [
  "Tap the button to open WhatsApp",
  "Tell us your event type, date, city and guest count",
  "Get the best quote in the market from our team",
];

export default function ContactPage() {
  return (
    <LowPolyBackground className="overflow-hidden py-12 md:py-20" inner="relative">
      <PngDoodle name="heart-balloon" className="absolute -top-2 right-4 hidden h-36 w-24 lg:block" />
      <div className="mb-10 max-w-3xl rounded-2xl bg-paper/85 px-6 py-6 backdrop-blur-sm sm:px-8">
        <SectionHeading
          as="h1"
          title="Contact Us"
          className="mb-4 md:mb-6"
          intro="The quickest way to a quote is WhatsApp. Message us and talk directly to our events team."
        />
      </div>

      <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr]">
        <section
          aria-labelledby="quote-title"
          className="relative rounded-2xl border-2 border-ink bg-paper p-6 shadow-[6px_6px_0_var(--ink)] sm:p-10"
        >
          <Doodle name="burst" color="var(--logo-coral)" strokeWidth={5} className="absolute -left-4 -top-8 h-16 w-16" />
          <h2 id="quote-title" className="hand-title text-5xl sm:text-6xl">
            Get a quote on WhatsApp
          </h2>
          <p className="mt-5 max-w-xl text-lg text-ink-soft">
            Corporate events, conferences, brand activations, digital campaigns, branding or customized merchandise
            and corporate gifts: tell us what you have in mind and we&apos;ll put together the best quote in the market.
          </p>

          <ol className="mt-8 space-y-4">
            {steps.map((s, i) => (
              <li key={s} className="flex items-center gap-4 text-lg">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-[3px] border-ink bg-highlight font-punch text-sm font-extrabold">
                  0{i + 1}
                </span>
                <span>{s}</span>
              </li>
            ))}
          </ol>

          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn mt-10 w-full -rotate-1 border-ink bg-whatsapp py-5 text-lg text-ink shadow-[5px_5px_0_var(--ink)] hover:-translate-y-0.5 sm:w-auto sm:px-10"
          >
            <WhatsAppIcon className="h-7 w-7" />
            Chat on WhatsApp now
          </a>

          <div className="mt-10 border-t border-ink/15 pt-6">
            <p className="font-semibold">Or WhatsApp either number directly:</p>
            <ul className="mt-3 flex flex-wrap gap-3">
              {site.phones.map((p) => (
                <li key={p.tel}>
                  <a href={waLink(p.tel)} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                    <WhatsAppIcon className="h-5 w-5 text-[#128c3e]" />
                    {p.display}
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-sm text-ink-soft">
              Prefer email?{" "}
              <a href={`mailto:${site.email}`} className="link-underline">
                {site.email}
              </a>
            </p>
          </div>
        </section>

        <aside aria-label="Our offices" className="space-y-6">
          {site.offices.map((o, i) => (
            <address
              key={o.city}
              className="rounded-2xl border-2 border-ink/80 bg-paper/95 p-6 not-italic"
              style={{ rotate: `${i % 2 ? 0.8 : -0.8}deg` }}
            >
              <h2 className="text-base">
                <Highlight rotate={i % 2 ? 2 : -2}>{o.label}</Highlight>
              </h2>
              <p className="mt-3 leading-relaxed">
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
                className="link-underline mt-3 inline-flex items-center gap-1 font-semibold"
              >
                Open in Google Maps <span aria-hidden>↗</span>
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </address>
          ))}
        </aside>
      </div>
    </LowPolyBackground>
  );
}
