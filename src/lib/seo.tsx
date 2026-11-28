import type { Metadata } from "next";
import { site } from "@/content/site";
import type { Project } from "@/content/projects";
import { services } from "@/content/services";

export const absoluteUrl = (path = "/") => new URL(path, site.url).toString();

export function pageMetadata({
  title,
  description,
  path,
  image,
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path, types: { "text/markdown": `/md${path === "/" ? "" : path}` } },
    openGraph: {
      title,
      description,
      url: path,
      siteName: site.name,
      locale: "en_PK",
      type: "website",
      ...(image ? { images: [{ url: image }] } : {}),
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

export const orgId = absoluteUrl("/#organization");

const postal = (o: (typeof site.offices)[number]) => ({
  "@type": "PostalAddress",
  streetAddress: o.address.slice(0, -1).join(", "),
  addressLocality: o.city,
  addressRegion: o.city === "Karachi" ? "Sindh" : "Punjab",
  ...("postalCode" in o && o.postalCode ? { postalCode: o.postalCode } : {}),
  addressCountry: "PK",
});

export function organizationJsonLd() {
  const offices = site.offices.map((o, i) => ({
    "@type": ["ProfessionalService", "LocalBusiness"],
    "@id": absoluteUrl(`/#office-${o.city.toLowerCase()}`),
    name: `${site.name} – Event Management Company ${o.label}`,
    description: site.description,
    url: site.url,
    image: absoluteUrl("/images/brand/logo-eventronex.png"),
    email: site.email,
    telephone: site.phones[i % site.phones.length].tel,
    priceRange: "PKR",
    parentOrganization: { "@id": orgId },
    address: postal(o),
    hasMap: o.mapsUrl,
    areaServed: o.city === "Rawalpindi" ? ["Islamabad", "Rawalpindi"] : [o.city],
  }));

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": orgId,
        name: site.name,
        slogan: site.tagline,
        description: site.description,
        url: site.url,
        logo: absoluteUrl("/images/brand/logo-eventronex.png"),
        email: site.email,
        telephone: site.phones.map((p) => p.tel),
        taxID: site.ntn,
        sameAs: [site.social.youtube, site.social.instagram],
        address: site.offices.map(postal),
        areaServed: [
          { "@type": "City", name: "Islamabad" },
          { "@type": "City", name: "Rawalpindi" },
          { "@type": "City", name: "Lahore" },
          { "@type": "City", name: "Karachi" },
          { "@type": "Country", name: "Pakistan" },
        ],
        knowsAbout: ["Event management", "Corporate events", "Conferences", "Birthday parties", "Exhibition stall design", "Brand activations", "Digital marketing", "Customized merchandise"],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Event management & marketing services",
          itemListElement: services.map((s) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: s.title, description: s.blurb, url: absoluteUrl(`/services#${s.id}`) },
          })),
        },
        contactPoint: site.phones.map((p) => ({
          "@type": "ContactPoint",
          telephone: p.tel,
          contactType: "customer service",
          areaServed: "PK",
          availableLanguage: ["English", "Urdu"],
        })),
        location: offices.map((o) => ({ "@id": o["@id"] })),
      },
      {
        "@type": "WebSite",
        "@id": absoluteUrl("/#website"),
        name: site.name,
        url: site.url,
        inLanguage: "en-PK",
        publisher: { "@id": orgId },
      },
      ...offices,
    ],
  };
}

export function projectJsonLd(p: Project) {
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: p.title,
    headline: p.title,
    description: p.summary,
    url: absoluteUrl(`/work/${p.slug}`),
    image: absoluteUrl(p.cover),
    genre: p.category,
    ...(p.date ?? p.year ? { dateCreated: p.date ?? p.year } : {}),
    ...(p.city || p.venue
      ? { locationCreated: { "@type": "Place", name: [p.venue, p.city].filter(Boolean).join(", ") } }
      : {}),
    creator: { "@id": orgId },
    ...(p.videos?.length
      ? {
          video: p.videos.map((v) => ({
            "@type": "VideoObject",
            name: `${p.shortTitle ?? p.title}: ${v.label}`,
            description: p.summary,
            thumbnailUrl: absoluteUrl(v.poster),
            contentUrl: absoluteUrl(v.src),
            uploadDate: p.date ?? p.year,
          })),
        }
      : {}),
    ...(p.client ? { sourceOrganization: { "@type": "Organization", name: p.client } } : {}),
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: absoluteUrl(it.path) })),
  };
}

export function faqJsonLd(faqs: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
}

export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      // JSON.stringify output is safe here; escape "<" to avoid breaking out of the script tag.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
