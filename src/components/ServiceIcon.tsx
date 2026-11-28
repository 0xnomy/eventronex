import type { ServiceIcon as IconName } from "@/content/services";
import { cn } from "@/lib/cn";

const icons: Record<IconName, React.ReactNode> = {
  megaphone: (
    <>
      <path d="M10 26 L10 38 L18 38 L36 48 L36 16 L18 26 Z" />
      <path d="M18 38 L22 50 L28 50 L25 40" />
      <path d="M42 24 C 46 28 46 36 42 40" />
      <path d="M47 19 C 54 26 54 38 47 45" />
    </>
  ),
  calendar: (
    <>
      <rect x="12" y="16" width="40" height="36" rx="4" />
      <path d="M12 26 L52 26 M22 11 L22 20 M42 11 L42 20" />
      <path d="M32 31 L35 37.5 L42 38 L37 42.5 L38.5 49 L32 45.5 L25.5 49 L27 42.5 L22 38 L29 37.5 Z" />
    </>
  ),
  spotlight: (
    <>
      <path d="M14 14 L30 22 L26 30 L10 22 Z" />
      <path d="M28 26 L52 50 M26 30 L40 54 M34 20 L54 38" strokeDasharray="3 4" />
      <path d="M20 26 L20 52 M12 52 L28 52" />
    </>
  ),
  pen: (
    <>
      <path d="M44 10 L54 20 L24 50 L12 52 L14 40 Z" />
      <path d="M38 16 L48 26 M14 40 L24 50" />
    </>
  ),
  gift: (
    <>
      <rect x="12" y="26" width="40" height="10" rx="2" />
      <path d="M16 36 L16 54 L48 54 L48 36 M32 26 L32 54" />
      <path d="M32 26 C 26 14 14 16 20 24 C 22 26 28 26 32 26 C 36 26 42 26 44 24 C 50 16 38 14 32 26 Z" />
    </>
  ),
  sparkle: (
    <>
      <path d="M26 10 C 28 24 30 26 44 28 C 30 30 28 32 26 46 C 24 32 22 30 8 28 C 22 26 24 24 26 10 Z" />
      <path d="M46 38 C 47 45 48 46 55 47 C 48 48 47 49 46 56 C 45 49 44 48 37 47 C 44 46 45 45 46 38 Z" />
    </>
  ),
  chat: (
    <>
      <path d="M10 14 L42 14 L42 36 L22 36 L14 44 L14 36 L10 36 Z" />
      <path d="M46 24 L54 24 L54 46 L50 46 L50 52 L42 46 L28 46 L28 40" />
      <path d="M18 22 L34 22 M18 28 L30 28" />
    </>
  ),
};

export function ServiceIcon({ name, className, inverse }: { name: IconName; className?: string; inverse?: boolean }) {
  return (
    <span className={cn("inline-flex h-20 w-20 shrink-0 items-center justify-center rounded-full", inverse ? "bg-ink text-bone" : "bg-hot text-ink", className)}>
      <svg viewBox="0 0 64 64" className="h-11 w-11" aria-hidden fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
        {icons[name]}
      </svg>
    </span>
  );
}
