import { site } from "@/content/site";

export const dynamic = "force-static";

// Hand-written so we can declare Content Signals (https://contentsignals.org):
// appear in search and AI answers, but don't use the content for model training.
export function GET() {
  const body = `# ${site.name}
User-agent: *
Content-Signal: search=yes, ai-input=yes, ai-train=no
Allow: /
Disallow: /api/

Sitemap: ${site.url}/sitemap.xml
Host: ${site.url}

# Site summary for AI agents: ${site.url}/llms.txt
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
