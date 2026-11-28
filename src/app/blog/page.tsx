import Link from "next/link";
import { sortedBlogPosts } from "@/content/blog";
import { pageMetadata } from "@/lib/seo";
import { Img } from "@/components/Img";
import { PageHero } from "@/components/PageHero";
import { CtaBand } from "@/components/CtaBand";
import { Reveal } from "@/components/fx/Motion";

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
      <PageHero
        kicker="Blog"
        title="Notes from the *notebook*"
        intro="Guides and ideas on planning events, running campaigns and branding merchandise, from the team behind them."
        marquee="Notes from the notebook"
      />

      <section className="relative py-16 pb-24 md:pb-32">
        <div className="shell">
          <ul className="border-t border-line">
            {sortedBlogPosts.map((post, i) => (
              <li key={post.slug} className="border-b border-line">
                <Reveal y={30}>
                  <Link
                    href={`/blog/${post.slug}`}
                    data-cursor="Read"
                    className="group grid items-center gap-6 py-8 md:grid-cols-[4rem_1fr_18rem] md:gap-10 md:py-10"
                  >
                    <span className="label text-hot">{String(i + 1).padStart(2, "0")}</span>
                    <div>
                      <span className="label text-bone-soft">
                        {post.category} · {dateFmt(post.date)} · {post.readMins} min read
                      </span>
                      <h2 className="display mt-3 text-4xl transition-[color,transform] duration-500 group-hover:translate-x-3 group-hover:text-hot sm:text-5xl lg:text-6xl">
                        {post.title}
                      </h2>
                      <p className="mt-4 max-w-2xl text-bone-soft">{post.excerpt}</p>
                    </div>
                    <div className="relative aspect-[16/10] overflow-hidden rounded-xl">
                      <Img
                        src={post.cover}
                        alt={post.coverAlt}
                        fill
                        sizes="(min-width: 768px) 288px, 100vw"
                        className="object-cover grayscale transition-[transform,filter] duration-700 group-hover:scale-110 group-hover:grayscale-0"
                      />
                    </div>
                  </Link>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
