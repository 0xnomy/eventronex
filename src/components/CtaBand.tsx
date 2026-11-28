import { waHref } from "@/content/site";
import { SplitText } from "./fx/SplitText";
import { Magnetic, Marquee } from "./fx/Motion";
import { WhatsAppIcon } from "./WhatsAppFab";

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
              data-cursor="Chat"
              aria-label="Chat on WhatsApp for a quote (opens in a new tab)"
              className="group block"
            >
              <span className="flex flex-col items-center gap-5">
                <span className="relative flex h-44 w-44 items-center justify-center sm:h-52 sm:w-52">
                  {/* Expanding "ping" rings so the eye goes straight to WhatsApp */}
                  <span aria-hidden className="absolute inset-0 animate-ping rounded-full bg-whatsapp/45 [animation-duration:2.2s]" />
                  <span aria-hidden className="absolute inset-3 animate-ping rounded-full bg-whatsapp/30 [animation-delay:0.7s] [animation-duration:2.2s]" />
                  <span className="relative flex h-full w-full items-center justify-center rounded-full bg-whatsapp text-ink shadow-[0_20px_60px_-15px_rgba(12,12,11,0.6)] transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-6">
                    <WhatsAppIcon className="h-24 w-24 motion-safe:animate-[wa-wiggle_2.6s_ease-in-out_infinite] sm:h-28 sm:w-28" />
                  </span>
                </span>
                <span className="rounded-full bg-ink px-5 py-3 font-mono text-sm font-medium uppercase tracking-[0.14em] text-bone transition-colors group-hover:bg-bone group-hover:text-ink">
                  Chat on WhatsApp →
                </span>
              </span>
            </a>
          </Magnetic>
        </div>
      </div>
    </section>
  );
}
