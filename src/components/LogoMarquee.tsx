import Image from "next/image";
import { clients } from "@/content/clients";
import { imageInfo } from "@/lib/images";
import { cn } from "@/lib/cn";
import { Marquee } from "./fx/Motion";

function LogoTile({ name, logo }: { name: string; logo: string }) {
  const info = imageInfo(logo);
  return (
    <li className="flex h-28 w-48 shrink-0 items-center justify-center border-r border-line px-8 sm:w-60">
      <Image
        src={info.src}
        width={info.width}
        height={info.height}
        alt={name}
        sizes="200px"
        className="max-h-14 w-auto max-w-full object-contain mix-blend-multiply grayscale transition duration-500 hover:scale-110 hover:grayscale-0"
      />
    </li>
  );
}

/** Velocity-reactive logo strip for light sections. */
export function LogoMarquee({ className }: { className?: string }) {
  return (
    <div className={cn("border-y border-line", className)}>
      <Marquee speed={28} skew={false}>
        <ul className="flex">
          {clients.map((c) => (
            <LogoTile key={c.name} {...c} />
          ))}
        </ul>
      </Marquee>
    </div>
  );
}

export function LogoGrid() {
  return (
    <ul className="grid grid-cols-2 border-l border-t border-line sm:grid-cols-3 lg:grid-cols-5">
      {clients.map((c) => {
        const info = imageInfo(c.logo);
        return (
          <li
            key={c.name}
            className="group relative flex aspect-[3/2] items-center justify-center overflow-hidden border-b border-r border-line p-6"
          >
            <span aria-hidden className="absolute inset-0 origin-bottom scale-y-0 bg-hot transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-y-100" />
            <Image
              src={info.src}
              width={info.width}
              height={info.height}
              alt={c.name}
              sizes="220px"
              className="relative max-h-full w-auto max-w-full object-contain mix-blend-multiply grayscale transition duration-500 group-hover:scale-110"
            />
          </li>
        );
      })}
    </ul>
  );
}
