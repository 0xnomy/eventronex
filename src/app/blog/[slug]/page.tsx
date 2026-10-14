import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { blogPosts, getBlogPost, sortedBlogPosts, type BlogBlock } from "@/content/blog";
import { JsonLd, pageMetadata, absoluteUrl } from "@/lib/seo";
import { site, whatsappHref } from "@/content/site";
import { Img } from "@/components/Img";
import { Highlight } from "@/components/Highlight";
import { Doodle } from "@/components/Doodle";
import { LowPolyBackground } from "@/components/LowPolyBackground";
import { CtaBand } from "@/components/CtaBand";

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) return {};
  return pageMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
    image: post.cover,
  });
}

const dateFmt = (iso: string) =>
  new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

function Block({ block, i }: { block: BlogBlock; i: number }) {
  if (block.type === "h2") {
    return (
      <h2 key={i} className="hand-title mt-10 text-3xl">
        {block.text}
      </h2>
    );
  }
  if (block.type === "ul") {
    return (
      <ul key={i} className="mt-4 space-y-2.5">
        {block.items.map((it) => (
          <li key={it} className="flex gap-3">
            <Doodle name="tick" color="var(--logo-coral)" strokeWidth={5} className="mt-1 h-5 w-6 shrink-0" />
            <span>{it}</span>
          </li>
        ))}
      </ul>
    );
  }
  return (
    <p key={i} className="mt-4 leading-relaxed text-ink">
      {block.text}
    </p>
  );
}

export default async function BlogPostPage({ params }: Params) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();

  const more = sortedBlogPosts.filter((p) => p.slug !== post.slug).slice(0, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    image: absoluteUrl(post.cover),
    url: absoluteUrl(`/blog/${post.slug}`),
    author: { "@type": "Organization", name: site.name },
    publisher: { "@type": "Organization", name: site.name },
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <LowPolyBackground className="overflow-hidden pb-10 pt-14 md:pt-20" inner="relative">
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <Highlight rotate={-2} className="text-xs sm:text-sm">
            {post.category}
          </Highlight>
          <h1 className="hand-title relative mt-6 text-4xl text-ink sm:text-5xl lg:text-6xl">{post.title}</h1>
          <p className="mt-4 text-sm font-medium text-ink-soft">
            {dateFmt(post.date)} · {post.readMins} min read
          </p>
        </div>
      </LowPolyBackground>

      <article className="relative py-10 md:py-14">
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <div className="polaroid -rotate-1 pb-[0.6rem]">
            <div className="relative aspect-[16/9] overflow-hidden">
              <Img src={post.cover} alt={post.coverAlt} fill sizes="(min-width: 768px) 768px, 100vw" className="object-cover" priority />
            </div>
          </div>

          <div className="mt-10 text-lg">
            {post.body.map((b, i) => (
              <Block key={i} block={b} i={i} />
            ))}
          </div>

          <div className="mt-12 rounded-2xl border-2 border-ink bg-white p-6 text-center shadow-[6px_6px_0_var(--ink)] sm:p-8">
            <p className="hand-title text-2xl sm:text-3xl">Want help planning something like this?</p>
            <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="btn btn-yellow mt-5 inline-flex -rotate-1">
              Get a Quote on WhatsApp
            </a>
          </div>
        </div>
      </article>

      {more.length > 0 && (
        <section className="relative pb-24 md:pb-32">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <h2 className="hand-title text-3xl">More from the notebook</h2>
            <div className="mt-8 grid gap-8 sm:grid-cols-3">
              {more.map((p) => (
                <Link
                  key={p.slug}
                  href={`/blog/${p.slug}`}
                  className="group flex flex-col overflow-hidden rounded-lg border-2 border-ink bg-white shadow-[6px_6px_0_var(--ink)] transition-transform duration-300 hover:-translate-y-1"
                >
                  <div className="relative aspect-[16/10] overflow-hidden border-b-2 border-ink">
                    <Img
                      src={p.cover}
                      alt={p.coverAlt}
                      fill
                      sizes="(min-width: 1024px) 33vw, 100vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-5">
                    <h3 className="hand-title text-xl leading-tight">{p.title}</h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaBand />
    </>
  );
}
