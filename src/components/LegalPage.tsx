import { PageHero } from "./PageHero";

export type LegalSection = { heading: string; body: string[] };

/** Plain, readable legal page in the site theme. */
export function LegalPage({ kicker, title, updated, sections }: { kicker: string; title: string; updated: string; sections: LegalSection[] }) {
  return (
    <>
      <PageHero kicker={kicker} title={title} intro={`Last updated ${updated}.`} />
      <article className="border-t border-line py-16 md:py-24">
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          {sections.map((s, i) => (
            <section key={s.heading} className="mt-12 first:mt-0">
              <h2 className="display text-3xl sm:text-4xl">
                <span className="label mr-3 align-middle text-hot">{String(i + 1).padStart(2, "0")}</span>
                {s.heading}
              </h2>
              {s.body.map((p) => (
                <p key={p} className="mt-4 text-lg leading-relaxed text-bone/85">
                  {p}
                </p>
              ))}
            </section>
          ))}
        </div>
      </article>
    </>
  );
}
