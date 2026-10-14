import Link from "next/link";
import { merchItems, merchCategories } from "@/content/merchandise";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";
import { Img } from "@/components/Img";
import { SectionHeading } from "@/components/SectionHeading";
import { Highlight } from "@/components/Highlight";
import { Doodle } from "@/components/Doodle";
import { PngDoodle } from "@/components/PngDoodle";
import { CtaBand } from "@/components/CtaBand";

export const metadata = pageMetadata({
  title: "Customized Merchandise & Corporate Gifts",
  description:
    "Branded corporate goodies, promotional merchandise, customized gift boxes, welcome kits, employee gifts, event giveaways and personalized merchandise from EventroneX. Message us on WhatsApp for pricing.",
  path: "/merchandise",
});

const waHref = (text: string) => `https://wa.me/${site.whatsapp.number}?text=${encodeURIComponent(text)}`;

export default function MerchandisePage() {
  return (
    <>
      <section className="notebook notebook-spiral relative overflow-hidden pb-10 pt-14 md:pt-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:pl-20">
          <PngDoodle name="rain-lines" className="absolute right-10 top-10 hidden h-40 w-28 opacity-60 md:block" />
          <Highlight rotate={-2} className="text-xs sm:text-sm">
            Customized Merchandise & Corporate Gifts
          </Highlight>
          <SectionHeading
            as="h1"
            className="mt-6"
            title="Merch people actually keep"
            intro="Branded corporate goodies, promotional merchandise, customized gift boxes, welcome kits, employee gifts, event giveaways and personalized merchandise, designed to showcase your brand and leave a lasting impression."
          />
          <ul className="flex flex-wrap gap-2.5">
            {merchCategories.map((c, i) => (
              <li
                key={c}
                className="rounded-full border-2 border-ink bg-white px-4 py-1.5 text-sm font-semibold"
                style={{ transform: `rotate(${i % 2 ? 1 : -1}deg)` }}
              >
                {c}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="relative py-14 md:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {merchItems.map((m, i) => (
              <article
                key={m.slug}
                className="flex flex-col overflow-hidden rounded-lg border-2 border-ink bg-white shadow-[6px_6px_0_var(--ink)] transition-transform duration-300 hover:-translate-y-1 hover:rotate-[-0.5deg]"
              >
                <div className="relative aspect-[4/3] overflow-hidden border-b-2 border-ink">
                  <Img
                    src={m.photo}
                    alt={m.photoAlt}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover"
                  />
                  <Doodle
                    name="sparkle"
                    color="var(--logo-amber)"
                    strokeWidth={4}
                    className="absolute -right-2 -top-2 h-9 w-9"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h2 className="hand-title text-2xl">{m.name}</h2>
                  <p className="mt-2 flex-1 text-ink-soft">{m.blurb}</p>
                  <ul className="mt-3 flex flex-wrap gap-1.5">
                    {m.categories.map((c) => (
                      <li key={c} className="rounded-full bg-paper px-2.5 py-0.5 text-xs font-semibold text-ink-soft">
                        {c}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-5 flex items-center justify-between gap-3">
                    <span className="font-punch text-sm font-extrabold uppercase tracking-wide text-ink-soft">
                      Price on request
                    </span>
                    <a
                      href={waHref(`Hi EventroneX! I'd like a quote for the "${m.name}".`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-yellow -rotate-1 px-4 py-2 text-sm"
                    >
                      Ask for a quote
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <p className="mt-10 max-w-2xl text-ink-soft">
            Don&apos;t see what you need? We design and source custom merchandise to your brief and budget, from a
            single welcome kit to thousands of event giveaways. Tell us your quantity, branding and deadline on{" "}
            <Link href="/contact" className="link-underline font-semibold">
              WhatsApp
            </Link>{" "}
            and we&apos;ll put together a quote.
          </p>
        </div>
      </section>

      <CtaBand title="Let's put your brand on something people keep." />
    </>
  );
}
