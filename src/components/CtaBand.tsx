import { site, whatsappHref } from "@/content/site";
import { LowPolyBackground } from "./LowPolyBackground";
import { Doodle } from "./Doodle";
import { PngDoodle } from "./PngDoodle";

export function CtaBand({
  title = "Let's make this a crescendo of success together!",
  showProfile = true,
}: {
  title?: string;
  showProfile?: boolean;
}) {
  return (
    <LowPolyBackground className="overflow-hidden py-20 md:py-28" inner="relative">
      <PngDoodle name="heart-balloon" className="absolute -top-6 right-2 hidden h-44 w-28 md:block lg:right-10" />
      <PngDoodle name="sun" className="absolute -left-4 bottom-0 hidden h-20 w-32 opacity-70 md:block" delay={0.3} />
      <div className="relative mx-auto max-w-3xl rounded-2xl bg-paper/85 px-6 py-12 text-center shadow-xl backdrop-blur-sm sm:px-12">
        <Doodle name="burst" color="var(--logo-coral)" strokeWidth={5} className="absolute -left-3 -top-8 h-16 w-16" />
        <h2 className="hand-title text-4xl sm:text-5xl lg:text-6xl">{title}</h2>
        <p className="mx-auto mt-5 max-w-xl text-lg text-ink-soft">
          Tell us your date, city and idea on WhatsApp, and we&apos;ll come back with the best quote in the market.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="btn btn-yellow -rotate-1">
            Chat on WhatsApp for a quote
          </a>
          {showProfile && (
            <a href={site.companyProfilePdf} download className="btn btn-ghost">
              Download company profile
            </a>
          )}
        </div>
      </div>
    </LowPolyBackground>
  );
}
