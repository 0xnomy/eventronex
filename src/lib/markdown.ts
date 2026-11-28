// Markdown versions of every page, for AI agents and LLM crawlers.
// Served at /md/<path> and, via src/proxy.ts, whenever a request sends
// `Accept: text/markdown`. Built from the same content files as the pages.
import { site, waHref } from "@/content/site";
import { services } from "@/content/services";
import { projects, getProject } from "@/content/projects";
import { sortedBlogPosts, getBlogPost } from "@/content/blog";
import { processSteps, whyUs } from "@/content/process";
import { team } from "@/content/team";
import { clients } from "@/content/clients";
import { merchItems } from "@/content/merchandise";
import { landings, getLanding } from "@/content/landing";

const abs = (p: string) => new URL(p, site.url).toString();
const list = (items: string[]) => items.map((i) => `- ${i}`).join("\n");

function contact() {
  return [
    "## Get a quote",
    `WhatsApp (fastest): ${waHref()}`,
    `Phone: ${site.phones.map((p) => p.display).join(", ")}`,
    `Email: ${site.email}`,
    "",
    "### Offices",
    ...site.offices.map((o) => `- **${o.label}**: ${o.address.join(", ")}`),
  ].join("\n");
}

function frame(title: string, body: string, path: string) {
  return `# ${title}\n\n> ${site.name}: event management company in Islamabad, Rawalpindi, Lahore and Karachi, Pakistan.\n> Canonical: ${abs(path)}\n\n${body.trim()}\n\n${contact()}\n`;
}

const pages: Record<string, () => string> = {
  "/": () =>
    frame(
      "EventroneX: Event Management Company in Islamabad, Lahore & Karachi",
      [
        site.about,
        "## Services",
        services.map((s) => `### ${s.title}\n${s.blurb}\n${list(s.items)}`).join("\n\n"),
        "## Featured work",
        list(projects.filter((p) => p.featured).map((p) => `[${p.title}](${abs(`/work/${p.slug}`)}): ${p.summary}`)),
        "## Why choose us",
        list(whyUs.map((w) => `**${w.title}**: ${w.text}`)),
        "## Clients",
        clients.map((c) => c.name).join(", "),
        "## Event services by city and type",
        list(landings.map((l) => `[${l.linkLabel}](${abs(`/${l.slug}`)})`)),
      ].join("\n\n"),
      "/",
    ),
  "/services": () =>
    frame(
      "Event management & marketing services",
      services.map((s) => `## ${s.title}\n${s.blurb}\n\n${list(s.items)}\n\nQuote: ${waHref(`Hi EventroneX! I'd like a quote for ${s.title}.`)}`).join("\n\n"),
      "/services",
    ),
  "/work": () =>
    frame(
      "Our work",
      projects
        .map((p) => `## [${p.title}](${abs(`/work/${p.slug}`)})\n${[p.category, p.client, p.venue ?? p.city, p.year].filter(Boolean).join(" · ")}\n\n${p.summary}`)
        .join("\n\n"),
      "/work",
    ),
  "/about": () =>
    frame(
      "About EventroneX",
      [site.about, "## Team", list(team.map((m) => `${m.name}, ${m.role}`)), "## Clients", clients.map((c) => c.name).join(", ")].join("\n\n"),
      "/about",
    ),
  "/process": () => frame("Our 11-step event process", processSteps.map((s) => `${s.n}. **${s.title}**: ${s.line}`).join("\n"), "/process"),
  "/merchandise": () =>
    frame(
      "Customized merchandise & corporate gifts",
      merchItems.map((m) => `## ${m.name}\n${m.blurb}\n\nCategories: ${m.categories.join(", ")}. Price on request.`).join("\n\n"),
      "/merchandise",
    ),
  "/blog": () => frame("Blog", list(sortedBlogPosts.map((p) => `[${p.title}](${abs(`/blog/${p.slug}`)}) (${p.date}): ${p.excerpt}`)), "/blog"),
  "/contact": () => frame("Contact EventroneX", "The quickest way to a quote is WhatsApp. Tell us your event type, date, city and guest count.", "/contact"),
};

export function markdownFor(path: string): string | null {
  const clean = "/" + path.replace(/^\/+|\/+$/g, "");
  if (pages[clean]) return pages[clean]();

  const [, a, b] = clean.split("/");
  if (a === "work" && b) {
    const p = getProject(b);
    if (!p) return null;
    const meta = [
      p.client && `Client: ${p.client}`,
      p.partners?.length && `Partners: ${p.partners.join(", ")}`,
      (p.venue || p.city) && `Where: ${[p.venue, p.city].filter(Boolean).join(", ")}`,
      p.year && `Year: ${p.year}`,
      `Category: ${p.category}`,
    ].filter(Boolean) as string[];
    return frame(p.title, [list(meta), p.summary, "## What we did", list(p.whatWeDid)].join("\n\n"), `/work/${p.slug}`);
  }
  if (a === "blog" && b) {
    const post = getBlogPost(b);
    if (!post) return null;
    const body = post.body
      .map((blk) => (blk.type === "h2" ? `## ${blk.text}` : blk.type === "ul" ? list(blk.items) : blk.text))
      .join("\n\n");
    return frame(post.title, `${post.date} · ${post.readMins} min read\n\n${body}`, `/blog/${post.slug}`);
  }
  const l = a && !b ? getLanding(a) : undefined;
  if (l) {
    return frame(
      l.h1.replace(/\*/g, ""),
      [
        l.intro,
        ...l.sections.map((s) => `## ${s.heading}\n${s.body}${s.points ? `\n\n${list(s.points)}` : ""}`),
        "## FAQ",
        l.faqs.map((f) => `**${f.q}**\n${f.a}`).join("\n\n"),
        `Quote on WhatsApp: ${waHref(l.whatsapp)}`,
      ].join("\n\n"),
      `/${l.slug}`,
    );
  }
  return null;
}

export const markdownPaths = () => [
  ...Object.keys(pages),
  ...projects.map((p) => `/work/${p.slug}`),
  ...sortedBlogPosts.map((p) => `/blog/${p.slug}`),
  ...landings.map((l) => `/${l.slug}`),
];

export function llmsTxt() {
  return `# ${site.name}

> ${site.description}

${site.name} plans, designs, produces and markets events across Pakistan from offices in Karachi, Lahore and Rawalpindi/Islamabad. The fastest way to get a quote is WhatsApp: ${waHref()}

Every page is also available as Markdown: send \`Accept: text/markdown\`, or use the /md/ links below.

## Main pages
${list(
  [
    ["Home", "/"],
    ["Services", "/services"],
    ["Our work", "/work"],
    ["Customized merchandise & corporate gifts", "/merchandise"],
    ["About & team", "/about"],
    ["Process", "/process"],
    ["Blog", "/blog"],
    ["Contact", "/contact"],
  ].map(([n, p]) => `[${n}](${abs(p)}): Markdown at ${abs(`/md${p === "/" ? "" : p}`)}`),
)}

## Event services by city and type
${list(landings.map((l) => `[${l.linkLabel}](${abs(`/${l.slug}`)}): ${l.description}`))}

## Case studies
${list(projects.map((p) => `[${p.title}](${abs(`/work/${p.slug}`)}): ${p.summary}`))}

## Articles
${list(sortedBlogPosts.map((p) => `[${p.title}](${abs(`/blog/${p.slug}`)}): ${p.excerpt}`))}

## Contact
- WhatsApp: ${waHref()}
- Phone: ${site.phones.map((p) => p.display).join(", ")}
- Email: ${site.email}
${site.offices.map((o) => `- ${o.label} office: ${o.address.join(", ")}`).join("\n")}

## Optional
- [Terms of use](${abs("/terms")})
- [Privacy policy](${abs("/privacy")})
- [Sitemap](${abs("/sitemap.xml")})
`;
}
