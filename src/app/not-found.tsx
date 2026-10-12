import Link from "next/link";
import { NotebookSection } from "@/components/NotebookSection";
import { Doodle } from "@/components/Doodle";
import { PngDoodle } from "@/components/PngDoodle";

export default function NotFound() {
  return (
    <NotebookSection className="relative min-h-[70vh] overflow-hidden" inner="relative text-center">
      <PngDoodle name="clouds" className="mx-auto h-16 w-52" />
      <p className="mt-8 font-punch text-7xl font-extrabold sm:text-8xl">
        4<span className="inline-block -rotate-12 bg-highlight px-2">0</span>4
      </p>
      <h1 className="hand-title relative mx-auto mt-8 inline-block max-w-3xl text-5xl sm:text-6xl">
        Oops, this page got lost in planning
        <Doodle name="underline" trigger="mount" delay={0.4} strokeWidth={4} color="var(--logo-coral)" className="absolute -bottom-4 left-0 h-5 w-full" />
      </h1>
      <p className="mx-auto mt-10 max-w-lg text-lg text-ink-soft">
        Maybe it was moved, maybe it was only ever a doodle. Let&apos;s get you back to the good stuff.
      </p>
      <div className="mt-10 flex flex-wrap justify-center gap-4">
        <Link href="/" className="btn btn-yellow -rotate-1">
          Back to home
        </Link>
        <Link href="/work" className="btn btn-ghost">
          See our work
        </Link>
      </div>
      <Doodle name="triangles" trigger="mount" delay={0.8} strokeWidth={3.5} className="absolute left-4 top-24 hidden h-24 w-20 text-ink/60 md:block" />
      <Doodle name="star" trigger="mount" delay={1} strokeWidth={4} color="var(--logo-amber)" className="absolute right-10 top-40 hidden h-14 w-14 md:block" />
    </NotebookSection>
  );
}
