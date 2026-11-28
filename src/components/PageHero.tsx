import { cn } from "@/lib/cn";
import { SplitText } from "./fx/SplitText";
import { Scramble } from "./fx/Scramble";
import { Reveal, Marquee } from "./fx/Motion";

/**
 * Interior-page opener: kicker, giant split title, intro, optional extras,
 * then a velocity marquee of the title as a section break.
 */
export function PageHero({
  kicker,
  title,
  intro,
  children,
  marquee,
  className,
}: {
  kicker: string;
  title: string;
  intro?: React.ReactNode;
  children?: React.ReactNode;
  marquee?: string;
  className?: string;
}) {
  return (
    <section className={cn("grid-bg relative overflow-hidden pt-[calc(var(--header-h)+4rem)] md:pt-[calc(var(--header-h)+6rem)]", className)}>
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_70%_0%,rgba(255,90,31,0.18),transparent_55%)]" />
      <div className="shell relative pb-14 md:pb-20">
        <div className="mb-8 flex items-center gap-3 text-bone-soft">
          <span className="h-2 w-2 rounded-full bg-hot" />
          <Scramble text={kicker} />
        </div>
        <SplitText as="h1" trigger="intro" text={title} className="display max-w-6xl text-[3.4rem] sm:text-8xl lg:text-[9rem]" />
        {intro && (
          <Reveal delay={0.4} className="mt-8 max-w-2xl text-lg leading-relaxed text-bone-soft sm:text-xl">
            <p>{intro}</p>
          </Reveal>
        )}
        {children && <div className="mt-10">{children}</div>}
      </div>
      {marquee && (
        <div aria-hidden>
        <Marquee speed={45} className="border-y border-line py-4" itemClassName="gap-10 pr-10">
          <span className="display stroke-text text-5xl text-bone sm:text-7xl">{marquee}</span>
          <span aria-hidden className="text-4xl text-hot">✺</span>
          <span className="display text-5xl text-bone sm:text-7xl">{marquee}</span>
          <span aria-hidden className="text-4xl text-hot">✺</span>
        </Marquee>
        </div>
      )}
    </section>
  );
}
