import Image from "next/image";
import { clients } from "@/content/clients";
import { imageInfo } from "@/lib/images";
import { cn } from "@/lib/cn";

function LogoTile({ name, logo, hidden }: { name: string; logo: string; hidden?: boolean }) {
  const info = imageInfo(logo);
  return (
    <li className="flex h-24 w-44 shrink-0 items-center justify-center px-5 sm:w-52" aria-hidden={hidden || undefined}>
      <Image
        src={info.src}
        width={info.width}
        height={info.height}
        alt={hidden ? "" : name}
        sizes="200px"
        className="max-h-16 w-auto max-w-full object-contain opacity-90 mix-blend-multiply contrast-125 grayscale transition duration-300 hover:opacity-100 hover:contrast-100 hover:grayscale-0"
      />
    </li>
  );
}

/** Slow, infinite greyscale logo strip. Pauses on hover; static under reduced motion. */
export function LogoMarquee({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "group relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]",
        className,
      )}
    >
      <ul className="flex w-max motion-safe:animate-marquee group-hover:[animation-play-state:paused] motion-reduce:w-full motion-reduce:flex-wrap motion-reduce:justify-center">
        {clients.map((c) => (
          <LogoTile key={c.name} {...c} />
        ))}
        {clients.map((c) => (
          <LogoTile key={`${c.name}-dup`} {...c} hidden />
        ))}
      </ul>
    </div>
  );
}

export function LogoGrid() {
  return (
    <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
      {clients.map((c, i) => {
        const info = imageInfo(c.logo);
        return (
          <li
            key={c.name}
            className="group flex aspect-[3/2] items-center justify-center rounded-md border border-ink/10 bg-white p-5 shadow-sm transition hover:-rotate-1 hover:shadow-md"
            style={{ rotate: `${((i * 37) % 5) - 2}deg` }}
          >
            <Image
              src={info.src}
              width={info.width}
              height={info.height}
              alt={c.name}
              sizes="220px"
              className="max-h-full w-auto max-w-full object-contain grayscale transition duration-300 group-hover:grayscale-0"
            />
          </li>
        );
      })}
    </ul>
  );
}
