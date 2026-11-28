import Link from "next/link";
import { SplitText } from "@/components/fx/SplitText";
import { Marquee } from "@/components/fx/Motion";

export default function NotFound() {
  return (
    <section className="grid-bg relative flex min-h-svh flex-col justify-center overflow-hidden pt-[var(--header-h)]">
      <div aria-hidden className="pointer-events-none absolute inset-0 flex flex-col justify-center gap-4 opacity-[0.07]">
        <Marquee speed={60}>
          <span className="display-wide pr-10 text-[22vw]">404 404</span>
        </Marquee>
        <Marquee speed={60} reverse>
          <span className="display-wide pr-10 text-[22vw]">404 404</span>
        </Marquee>
      </div>
      <div className="shell relative text-center">
        <p aria-hidden className="display-wide glitch text-[28vw] leading-none text-hot sm:text-[20vw]" data-text="404">
          404
        </p>
        <SplitText
          as="h1"
          text="Oops, this page got *lost in planning*"
          className="display mx-auto mt-6 max-w-4xl text-5xl sm:text-7xl"
        />
        <p className="mx-auto mt-8 max-w-lg text-lg text-bone-soft">
          Maybe it was moved, maybe it was only ever a doodle. Let&apos;s get you back to the good stuff.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Link href="/" className="btn btn-hot">
            <span>Back to home</span>
          </Link>
          <Link href="/work" className="btn btn-line text-bone">
            <span>See our work</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
