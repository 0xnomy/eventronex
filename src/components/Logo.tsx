import Image from "next/image";
import mark from "../../public/images/brand/logo-mark.png";
import full from "../../public/images/brand/logo-eventronex-trim.png";
import { cn } from "@/lib/cn";

type Props = {
  variant?: "inline" | "stacked";
  className?: string;
  priority?: boolean;
};

/**
 * EventroneX logo. "inline" pairs the multicolour knot mark with a live-text
 * wordmark (crisp at any size, inherits the text colour); "stacked" uses the
 * original artwork.
 */
export function Logo({ variant = "inline", className, priority }: Props) {
  if (variant === "stacked") {
    return (
      <Image
        src={full}
        alt="EventroneX – Planning Experiences"
        className={cn("h-auto w-32", className)}
        sizes="160px"
        priority={priority}
      />
    );
  }
  return (
    <span className={cn("group inline-flex items-center gap-2 min-[360px]:gap-2.5", className)}>
      <Image
        src={mark}
        alt=""
        className="h-8 w-auto transition-transform min-[360px]:h-9 duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:rotate-[360deg]"
        sizes="48px"
        priority={priority}
      />
      <span className="flex flex-col leading-none">
        <span className="font-display text-[1.05rem] font-extrabold min-[360px]:text-[1.2rem] uppercase tracking-tight [font-variation-settings:'wdth'_110]">
          EventroneX
        </span>
        <span className="label mt-1 text-[0.55rem] tracking-[0.2em] opacity-60">Planning Experiences</span>
      </span>
    </span>
  );
}
