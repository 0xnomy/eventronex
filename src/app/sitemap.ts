import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { projects } from "@/content/projects";
import { blogPosts } from "@/content/blog";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/work", "/services", "/merchandise", "/blog", "/about", "/process", "/contact"].map((p) => ({
    url: `${site.url}${p}`,
    changeFrequency: "monthly" as const,
    priority: p === "" ? 1 : 0.8,
  }));
  const work = projects.map((p) => ({
    url: `${site.url}/work/${p.slug}`,
    changeFrequency: "yearly" as const,
    priority: p.featured ? 0.8 : 0.6,
    images: [`${site.url}${p.cover}`],
  }));
  const blog = blogPosts.map((p) => ({
    url: `${site.url}/blog/${p.slug}`,
    changeFrequency: "yearly" as const,
    priority: 0.6,
    images: [`${site.url}${p.cover}`],
  }));
  return [...pages, ...work, ...blog];
}
