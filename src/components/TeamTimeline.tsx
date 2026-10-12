import Image from "next/image";
import { team, type TeamMember } from "@/content/team";
import { imageInfo } from "@/lib/images";
import { cn } from "@/lib/cn";

function Portrait({ m, big }: { m: TeamMember; big?: boolean }) {
  const info = imageInfo(m.photo);
  return (
    <div
      className={cn(
        "relative mx-auto overflow-hidden rounded-full bg-white p-1 shadow-[0_8px_24px_-12px_rgba(0,0,0,0.5)]",
        big ? "h-40 w-40 sm:h-48 sm:w-48" : "h-28 w-28 sm:h-32 sm:w-32",
      )}
      style={{ boxShadow: `0 0 0 3px ${m.ring}` }}
    >
      <div className="relative h-full w-full overflow-hidden rounded-full">
        <Image
          src={info.src}
          alt={`Portrait of ${m.name}, ${m.role}`}
          fill
          sizes={big ? "200px" : "140px"}
          placeholder={info.blurDataURL ? "blur" : "empty"}
          blurDataURL={info.blurDataURL}
          className="object-cover"
          style={{ objectPosition: m.focus, transform: `scale(${m.zoom})`, transformOrigin: m.focus }}
        />
      </div>
    </div>
  );
}

function Member({ m, i, as: Tag = "li" }: { m: TeamMember; i: number; as?: "li" | "div" }) {
  return (
    <Tag className={cn("relative flex shrink-0 snap-center flex-col items-center text-center", m.featured ? "w-56" : "w-40 sm:w-44")}>
      <Portrait m={m} big={m.featured} />
      <p
        className="relative mt-4 inline-block bg-highlight px-2.5 py-0.5 font-punch text-sm font-extrabold text-ink"
        style={{ rotate: `${i % 2 ? 2 : -2}deg` }}
      >
        {m.name}
      </p>
      <p className="mt-1.5 text-sm text-ink-soft">{m.role}</p>
    </Tag>
  );
}

/** Circular portraits strung along a line like a timeline. CEO first and larger. */
export function TeamTimeline({ members = team }: { members?: TeamMember[] }) {
  return (
    <div
      className="no-scrollbar relative -mx-5 snap-x snap-proximity overflow-x-auto px-5 pb-6 sm:-mx-8 sm:px-8"
      tabIndex={0}
      role="region"
      aria-label="Team members (scroll sideways for more)"
    >
      <div className="relative w-max">
        <div aria-hidden className="absolute left-10 right-10 top-14 h-0.5 bg-ink/70 sm:top-16" />
        <ul className="relative flex items-start gap-6 sm:gap-8">
          {members.map((m, i) => (
            <Member key={m.name} m={m} i={i} />
          ))}
        </ul>
      </div>
    </div>
  );
}

/** Grid version for the About page; each row sits on its own line. */
export function TeamGrid() {
  const [ceo, ...rest] = team;
  return (
    <div>
      <div className="flex justify-center">
        <Member as="div" m={ceo} i={0} />
      </div>
      <ul className="relative mt-12 grid grid-cols-2 gap-x-4 gap-y-12 sm:grid-cols-3 lg:grid-cols-5">
        {rest.map((m, i) => (
          <li key={m.name} className="relative flex justify-center">
            <span aria-hidden className="absolute -left-2 -right-2 top-14 h-0.5 bg-ink/60 sm:top-16" />
            <Member as="div" m={m} i={i + 1} />
          </li>
        ))}
      </ul>
    </div>
  );
}
