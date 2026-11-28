import { waHref } from "@/content/site";
import { SplitText } from "./fx/SplitText";
import { Magnetic, Marquee, SpinBadge } from "./fx/Motion";

export function CtaBand({
  title = "Let's make this a crescendo of success together!",
  message,
}: {
  title?: string;
  /** Pre-filled WhatsApp text for this page's context. */
  message?: string;
}) {
  return (
    <section className="hot relative overflow-hidden" aria-label="Get a quote">
      <Marquee speed={50} className="border-b border-ink/20 py-3" itemClassName="gap-8 pr-8">
        {["Get a quote", "WhatsApp us", "Lahore", "Karachi", "Islamabad", "Nationwide", "Get a quote", "WhatsApp us", "Lahore", "Karachi", "Islamabad", "Nationwide"].map((t, i) => (
          <span key={i} className="label flex items-center gap-8 text-ink">
            {t} <span aria-hidden>✺</span>
          </span>
        ))}
      </Marquee>
      <div className="shell grid items-center gap-12 py-20 md:py-28 lg:grid-cols-[1.6fr_1fr]">
        <div>
          <SplitText text={title} className="display text-[3.2rem] sm:text-7xl lg:text-8xl xl:text-[7.5rem]" accentClassName="serif-i" />
          <p className="mt-8 max-w-xl text-lg text-ink/80">
            Tell us your date, city and idea on WhatsApp, and we&apos;ll come back with the best quote in the market.
          </p>
        </div>
        <div className="flex justify-center lg:justify-end">
          <Magnetic strength={0.4}>
            <a
              href={waHref(message)}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="Let's go"
              aria-label="Chat on WhatsApp for a quote (opens in a new tab)"
              className="group block"
            >
              <SpinBadge text="Chat on WhatsApp for a quote" className="h-56 w-56 text-ink sm:h-64 sm:w-64">
                <span className="flex h-28 w-28 items-center justify-center rounded-full bg-ink text-4xl text-hot transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-45 sm:h-32 sm:w-32">
                  →
                </span>
              </SpinBadge>
            </a>
          </Magnetic>
        </div>
      </div>
    </section>
  );
}
