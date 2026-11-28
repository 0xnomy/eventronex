import { cn } from "@/lib/cn";
import { SplitText } from "./fx/SplitText";
import { Scramble } from "./fx/Scramble";
import { Reveal } from "./fx/Motion";

type Props = {
  /** Supports *accent* words (italic serif). */
  title: string;
  kicker?: string;
  index?: string;
  intro?: React.ReactNode;
  align?: "left" | "center";
  as?: "h1" | "h2";
  className?: string;
  titleClassName?: string;
  id?: string;
  trigger?: "view" | "intro";
};

/** Mono kicker with index, huge condensed title that rises word by word, optional intro. */
export function SectionHeading({
  title,
  kicker,
  index,
  intro,
  align = "left",
  as = "h2",
  className,
  titleClassName,
  id,
  trigger = "view",
}: Props) {
  const center = align === "center";
  return (
    <div className={cn("mb-12 md:mb-16", center && "mx-auto text-center", className)}>
      {(kicker || index) && (
        <div className={cn("mb-6 flex items-center gap-3 text-bone-soft [.light_&]:text-ink/60", center && "justify-center")}>
          {index && <span className="label text-hot">({index})</span>}
          {kicker && <Scramble text={kicker} />}
          <span aria-hidden className="h-px w-16 bg-current opacity-40" />
        </div>
      )}
      <SplitText
        as={as}
        id={id}
        trigger={trigger}
        text={title}
        className={cn("display text-[3rem] sm:text-7xl lg:text-8xl", titleClassName)}
      />
      {intro && (
        <Reveal delay={0.2} className={cn("mt-7 max-w-2xl text-lg leading-relaxed opacity-75 sm:text-xl", center && "mx-auto")}>
          <p>{intro}</p>
        </Reveal>
      )}
    </div>
  );
}
