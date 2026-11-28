import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { blogPosts, getBlogPost, sortedBlogPosts, type BlogBlock } from "@/content/blog";
import { JsonLd, pageMetadata, absoluteUrl, breadcrumbJsonLd } from "@/lib/seo";
import { site, waHref } from "@/content/site";
import { Img } from "@/components/Img";
import { CtaBand } from "@/components/CtaBand";
import { SplitText } from "@/components/fx/SplitText";
import { Scramble } from "@/components/fx/Scramble";
import { Parallax, Reveal } from "@/components/fx/Motion";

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
      <h2 key={i} className="display mt-14 text-4xl sm:text-5xl">
        {block.text}
      </h2>
    );
  }
  if (block.type === "ul") {
    return (
      <ul key={i} className="mt-6 border-t border-line">
        {block.items.map((it, j) => (
          <li key={it} className="flex gap-4 border-b border-line py-3">
            <span className="label mt-1.5 w-6 shrink-0 text-hot">{String(j + 1).padStart(2, "0")}</span>
            <span>{it}</span>
          </li>
        ))}
      </ul>
    );
  }
  return (
    <p key={i} className="mt-5 leading-relaxed text-bone/85">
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
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Blog", path: "/blog" }, { name: post.title, path: `/blog/${post.slug}` }])} />
      <section className="grid-bg relative overflow-hidden pt-[calc(var(--header-h)+4rem)] md:pt-[calc(var(--header-h)+6rem)]">
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_70%_0%,rgba(255,90,31,0.18),transparent_55%)]" />
        <div className="shell relative pb-12">
          <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-3 text-bone-soft">
            <Link href="/blog" className="label link-u">
              Blog
            </Link>
            <span aria-hidden>/</span>
            <Scramble text={post.category} className="text-hot" />
          </nav>
          <SplitText as="h1" trigger="intro" text={post.title} className="display max-w-6xl text-5xl sm:text-7xl lg:text-8xl" />
          <p className="label mt-8 text-bone-soft">
            {dateFmt(post.date)} · {post.readMins} min read
          </p>
        </div>
      </section>

      <article className="relative pb-16 md:pb-24">
        <div className="shell">
          <Reveal variant="clip">
            <Parallax amount={60} className="aspect-[16/9] rounded-[1.5rem] lg:aspect-[21/9]">
              <Img src={post.cover} alt={post.coverAlt} fill sizes="(min-width: 1280px) 1300px, 100vw" className="object-cover" priority />
            </Parallax>
          </Reveal>
        </div>
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <div className="mt-14 text-lg">
            {post.body.map((b, i) => (
              <Block key={i} block={b} i={i} />
            ))}
          </div>

          <div className="hot mt-16 rounded-[1.5rem] p-8 text-center sm:p-10">
            <p className="display text-4xl sm:text-5xl">Want help planning something like this?</p>
            <a href={waHref(`Hi EventroneX! I read "${post.title}" on your blog and I'd like a quote for my event.`)} target="_blank" rel="noopener noreferrer" className="btn btn-ink mt-7">
              <span>Get a Quote on WhatsApp</span>
            </a>
          </div>
        </div>
      </article>

      {more.length > 0 && (
        <section className="relative border-t border-line py-20 md:py-28">
          <div className="shell">
            <h2 className="display text-5xl sm:text-6xl">More from the notebook</h2>
            <div className="mt-10 grid gap-6 sm:grid-cols-3">
              {more.map((p, i) => (
                <Reveal key={p.slug} delay={i * 0.08}>
                  <Link href={`/blog/${p.slug}`} data-cursor="Read" className="group block">
                    <div className="relative aspect-[16/10] overflow-hidden rounded-xl">
                      <Img
                        src={p.cover}
                        alt={p.coverAlt}
                        fill
                        sizes="(min-width: 1024px) 33vw, 100vw"
                        className="object-cover grayscale transition-[transform,filter] duration-700 group-hover:scale-110 group-hover:grayscale-0"
                      />
                    </div>
                    <h3 className="display mt-4 text-2xl transition-colors group-hover:text-hot sm:text-3xl">{p.title}</h3>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaBand message={`Hi EventroneX! I read "${post.title}" on your blog and I'd like a quote for my event.`} />
    </>
  );
}
