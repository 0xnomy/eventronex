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
 * wordmark (crisp at any size); "stacked" uses the original artwork.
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
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <Image src={mark} alt="" className="h-10 w-auto" sizes="48px" priority={priority} />
      <span className="flex flex-col leading-none">
        <span className="text-[1.35rem] font-normal tracking-wide text-ink">EventroneX</span>
        <span className="mt-1 border-t border-ink/60 pt-0.5 text-[0.62rem] tracking-[0.12em] text-ink-soft">
          Planning Experiences
        </span>
      </span>
    </span>
  );
}
