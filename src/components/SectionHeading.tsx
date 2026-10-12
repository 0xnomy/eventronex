import { cn } from "@/lib/cn";
import { Doodle, type DoodleName } from "./Doodle";

type Props = {
  title: React.ReactNode;
  kicker?: React.ReactNode;
  intro?: React.ReactNode;
  doodle?: DoodleName;
  doodleColor?: string;
  align?: "left" | "center";
  as?: "h1" | "h2";
  className?: string;
  id?: string;
};

/** Big handwritten title with a self-drawing doodle underneath or beside it. */
export function SectionHeading({
  title,
  kicker,
  intro,
  doodle = "underline",
  doodleColor = "var(--ink)",
  align = "left",
  as = "h2",
  className,
  id,
}: Props) {
  const Tag = as;
  const center = align === "center";
  return (
    <div className={cn("mb-10 md:mb-14", center && "text-center", className)}>
      {kicker && <p className="mb-3 font-punch text-sm font-extrabold uppercase tracking-[0.18em] text-ink-soft">{kicker}</p>}
      <Tag
        id={id}
        className={cn(
          "hand-title relative inline-block text-[2.75rem] text-ink sm:text-6xl lg:text-7xl",
          as === "h1" && "text-5xl sm:text-7xl lg:text-8xl",
        )}
      >
        {title}
        {doodle === "underline" ? (
          <Doodle name="underlineLong" color={doodleColor} strokeWidth={3.5} className="absolute -bottom-5 left-0 h-auto w-full" />
        ) : (
          <Doodle name={doodle} color={doodleColor} strokeWidth={4} className="absolute -right-12 -top-6 h-12 w-12 sm:-right-16 sm:h-14 sm:w-14" />
        )}
      </Tag>
      {intro && (
        <div className={cn("mt-8 max-w-2xl text-lg leading-relaxed text-ink-soft", center && "mx-auto")}>{intro}</div>
      )}
    </div>
  );
}
