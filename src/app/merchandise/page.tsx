import Link from "next/link";
import { merchItems, merchCategories } from "@/content/merchandise";
import { waHref } from "@/content/site";
import { pageMetadata } from "@/lib/seo";
import { Img } from "@/components/Img";
import { PageHero } from "@/components/PageHero";
import { CtaBand } from "@/components/CtaBand";
import { Reveal } from "@/components/fx/Motion";

export const metadata = pageMetadata({
  title: "Customized Merchandise & Corporate Gifts in Pakistan",
  description:
    "Branded corporate goodies, promotional merchandise, customized gift boxes, welcome kits, employee gifts, event giveaways and personalized merchandise from EventroneX. Message us on WhatsApp for pricing.",
  path: "/merchandise",
});


export default function MerchandisePage() {
  return (
    <>
      <PageHero
        kicker="Customized Merchandise & Corporate Gifts"
        title="Merch people *actually keep*"
        intro="Branded corporate goodies, promotional merchandise, customized gift boxes, welcome kits, employee gifts, event giveaways and personalized merchandise, designed to showcase your brand and leave a lasting impression."
        marquee="Merch people actually keep"
      >
        <ul className="flex flex-wrap gap-2">
          {merchCategories.map((c) => (
            <li key={c} className="label rounded-full border border-line px-4 py-2 text-bone transition-colors hover:border-hot hover:text-hot">
              {c}
            </li>
          ))}
        </ul>
      </PageHero>

      <section className="relative py-20 md:py-28">
        <div className="shell">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {merchItems.map((m, i) => (
              <Reveal key={m.slug} delay={(i % 3) * 0.08} className="h-full">
                <article className="group flex h-full flex-col overflow-hidden rounded-[1.5rem] border border-line bg-ink-2 transition-colors duration-500 hover:border-hot">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Img
                      src={m.photo}
                      alt={m.photoAlt}
                      fill
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-110 group-hover:rotate-1"
                    />
                    <span className="label absolute left-4 top-4 rounded-full bg-ink/70 px-2.5 py-1 text-bone backdrop-blur">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h2 className="display text-3xl transition-colors group-hover:text-hot">{m.name}</h2>
                    <p className="mt-3 flex-1 text-bone-soft">{m.blurb}</p>
                    <ul className="mt-4 flex flex-wrap gap-1.5">
                      {m.categories.map((c) => (
                        <li key={c} className="rounded-full bg-ink-3 px-2.5 py-1 text-xs text-bone-soft">
                          {c}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-6 flex items-center justify-between gap-3 border-t border-line pt-5">
                      <span className="label text-bone-soft">Price on request</span>
                      <a
                        href={waHref(`Hi EventroneX! I'd like a quote for the "${m.name}".`)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-hot min-h-0 px-4 py-2.5"
                      >
                        <span>Ask for a quote</span>
                      </a>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <p className="mt-14 max-w-2xl text-lg text-bone-soft">
            Don&apos;t see what you need? We design and source custom merchandise to your brief and budget, from a
            single welcome kit to thousands of event giveaways. Tell us your quantity, branding and deadline on{" "}
            <Link href="/contact" className="text-hot underline underline-offset-4">
              WhatsApp
            </Link>{" "}
            and we&apos;ll put together a quote.
          </p>
        </div>
      </section>

      <CtaBand title="Let's put your brand on something people keep." message="Hi EventroneX! I'd like a quote for customized merchandise / corporate gifts." />
    </>
  );
}
