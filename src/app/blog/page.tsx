import Link from "next/link";
import { sortedBlogPosts } from "@/content/blog";
import { pageMetadata } from "@/lib/seo";
import { Img } from "@/components/Img";
import { SectionHeading } from "@/components/SectionHeading";
import { PngDoodle } from "@/components/PngDoodle";
import { CtaBand } from "@/components/CtaBand";

export const metadata = pageMetadata({
  title: "Blog: Event Planning, Marketing & Merchandise Ideas",
  description:
    "Guides and ideas from EventroneX on planning corporate events and conferences, brand activations, digital marketing campaigns and branded merchandise in Pakistan.",
  path: "/blog",
});

const dateFmt = (iso: string) =>
  new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

export default function BlogIndexPage() {
  return (
    <>
      <section className="notebook notebook-spiral relative overflow-hidden pb-10 pt-14 md:pt-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:pl-20">
          <PngDoodle name="rain-lines" className="absolute right-10 top-10 hidden h-40 w-28 opacity-60 md:block" />
          <SectionHeading
            as="h1"
            title="Notes from the notebook"
            intro="Guides and ideas on planning events, running campaigns and branding merchandise, from the team behind them."
          />
        </div>
      </section>

      <section className="relative py-10 pb-24 md:pb-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {sortedBlogPosts.map((post, i) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group flex flex-col overflow-hidden rounded-lg border-2 border-ink bg-white shadow-[6px_6px_0_var(--ink)] transition-transform duration-300 hover:-translate-y-1 hover:rotate-[-0.5deg]"
              >
                <div className="relative aspect-[16/10] overflow-hidden border-b-2 border-ink">
                  <Img
                    src={post.cover}
                    alt={post.coverAlt}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <span
                    className="inline-block w-fit rounded-full bg-paper px-3 py-1 text-xs font-semibold text-ink-soft"
                    style={{ transform: `rotate(${i % 2 ? 1 : -1}deg)` }}
                  >
                    {post.category}
                  </span>
                  <h2 className="hand-title mt-4 text-2xl leading-tight">{post.title}</h2>
                  <p className="mt-3 flex-1 text-ink-soft">{post.excerpt}</p>
                  <p className="mt-5 text-sm font-medium text-ink-soft">
                    {dateFmt(post.date)} · {post.readMins} min read
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
