import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { projects } from "@/content/projects";
import { blogPosts } from "@/content/blog";
import { landings } from "@/content/landing";

// Content is static and rebuilt on every deploy, so the build time is when it last changed.
const built = new Date();

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/work", "/services", "/merchandise", "/blog", "/about", "/process", "/contact"].map((p) => ({
    url: `${site.url}${p}`,
    lastModified: built,
    changeFrequency: "weekly" as const,
    priority: p === "" ? 1 : 0.8,
  }));
  const seo = landings.map((l) => ({
    url: `${site.url}/${l.slug}`,
    lastModified: built,
    changeFrequency: "monthly" as const,
    priority: 0.9,
  }));
  const work = projects.map((p) => ({
    url: `${site.url}/work/${p.slug}`,
    lastModified: built,
    changeFrequency: "yearly" as const,
    priority: p.featured ? 0.8 : 0.6,
    images: [`${site.url}${p.cover}`],
    ...(p.videos?.length ? { videos: p.videos.map((v) => ({ title: `${p.shortTitle ?? p.title}: ${v.label}`, thumbnail_loc: `${site.url}${v.poster}`, description: p.summary, content_loc: `${site.url}${v.src}` })) } : {}),
  }));
  const blog = blogPosts.map((p) => ({
    url: `${site.url}/blog/${p.slug}`,
    lastModified: new Date(p.date),
    changeFrequency: "yearly" as const,
    priority: 0.6,
    images: [`${site.url}${p.cover}`],
  }));
  const legal = ["/terms", "/privacy"].map((p) => ({ url: `${site.url}${p}`, lastModified: built, changeFrequency: "yearly" as const, priority: 0.2 }));
  return [...pages, ...seo, ...work, ...blog, ...legal];
}
