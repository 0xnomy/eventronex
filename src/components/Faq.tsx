import type { Faq as FaqItem } from "@/content/landing";
import { faqJsonLd, JsonLd } from "@/lib/seo";
import { SplitText } from "./fx/SplitText";

/** Accessible FAQ accordion (native <details>) with FAQPage structured data. */
export function Faq({ faqs, title = "Frequently asked *questions*", className }: { faqs: FaqItem[]; title?: string; className?: string }) {
  return (
    <section aria-labelledby="faq-title" className={className ?? "border-t border-line py-20 md:py-28"}>
      <JsonLd data={faqJsonLd(faqs)} />
      <div className="shell grid gap-10 lg:grid-cols-[1fr_1.6fr]">
        <SplitText as="h2" id="faq-title" text={title} className="display text-5xl sm:text-6xl" />
        <div className="border-t border-line">
          {faqs.map((f) => (
            <details key={f.q} className="group border-b border-line">
              <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg font-medium [&::-webkit-details-marker]:hidden">
                <h3>{f.q}</h3>
                <span aria-hidden className="text-2xl text-hot transition-transform duration-300 group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="pb-6 pr-10 leading-relaxed opacity-75">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
