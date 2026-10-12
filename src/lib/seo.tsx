import type { Metadata } from "next";
import { site } from "@/content/site";
import type { Project } from "@/content/projects";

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
    alternates: { canonical: path },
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

const orgId = absoluteUrl("/#organization");

export function organizationJsonLd() {
  const offices = site.offices.map((o, i) => ({
    "@type": "ProfessionalService",
    "@id": absoluteUrl(`/#office-${o.city.toLowerCase()}`),
    name: `${site.name} ${o.label}`,
    description: site.description,
    url: site.url,
    image: absoluteUrl("/images/brand/logo-eventronex.png"),
    email: site.email,
    telephone: site.phones[i % site.phones.length].tel,
    priceRange: "PKR",
    parentOrganization: { "@id": orgId },
    address: {
      "@type": "PostalAddress",
      streetAddress: o.address.slice(0, -1).join(", "),
      addressLocality: o.city,
      ...("postalCode" in o && o.postalCode ? { postalCode: o.postalCode } : {}),
      addressCountry: "PK",
    },
    areaServed: { "@type": "Country", name: "Pakistan" },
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
        areaServed: { "@type": "Country", name: "Pakistan" },
        contactPoint: site.phones.map((p) => ({
          "@type": "ContactPoint",
          telephone: p.tel,
          contactType: "customer service",
          areaServed: "PK",
          availableLanguage: ["English", "Urdu"],
        })),
        location: offices.map((o) => ({ "@id": o["@id"] })),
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
    ...(p.year ? { dateCreated: p.year } : {}),
    ...(p.city || p.venue
      ? { locationCreated: { "@type": "Place", name: [p.venue, p.city].filter(Boolean).join(", ") } }
      : {}),
    creator: { "@id": orgId },
    ...(p.client ? { sourceOrganization: { "@type": "Organization", name: p.client } } : {}),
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
