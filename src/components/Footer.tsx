import Link from "next/link";
import { nav, site, whatsappHref } from "@/content/site";
import { Logo } from "./Logo";
import { Highlight } from "./Highlight";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="lowpoly-soft border-t-2 border-ink/80">
      <div className="mx-auto max-w-7xl px-5 pb-28 pt-16 sm:px-8 md:pb-16">
        <div className="grid gap-12 lg:grid-cols-[1fr_2.3fr]">
          <div>
            <Link href="/" aria-label="EventroneX home" className="inline-block rounded-xl bg-white/80 p-4">
              <Logo variant="stacked" className="w-28" />
            </Link>
            <p className="mt-6 max-w-sm text-ink-soft">
              Event management, production and digital marketing, from Karachi, Lahore and Islamabad to anywhere in
              Pakistan.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={site.social.instagram} target="_blank" rel="noopener noreferrer" className="btn btn-ghost px-4 py-2 text-sm">
                Instagram
              </a>
              <a href={site.social.youtube} target="_blank" rel="noopener noreferrer" className="btn btn-ghost px-4 py-2 text-sm">
                YouTube
              </a>
              <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="btn btn-ghost px-4 py-2 text-sm">
                WhatsApp
              </a>
            </div>
          </div>

          <div className="grid gap-10 sm:grid-cols-2 md:grid-cols-[1fr_1fr_1fr_1.25fr]">
            {site.offices.map((o) => (
              <address key={o.city} className="not-italic">
                <Highlight as="h2" rotate={-2} className="text-sm">
                  {o.label}
                </Highlight>
                <p className="mt-3 text-[0.95rem] leading-relaxed">
                  {o.address.map((l) => (
                    <span key={l} className="block">
                      {l}
                    </span>
                  ))}
                </p>
                <a href={o.mapsUrl} target="_blank" rel="noopener noreferrer" className="link-underline mt-2 inline-block text-sm font-medium">
                  Open in Maps
                </a>
              </address>
            ))}
            <div>
              <Highlight as="h2" rotate={2} className="text-sm">
                Say hello
              </Highlight>
              <ul className="mt-3 space-y-1.5 text-[0.95rem]">
                {site.phones.map((p) => (
                  <li key={p.tel}>
                    <a href={`tel:${p.tel}`} className="link-underline">
                      {p.display}
                    </a>
                  </li>
                ))}
                <li>
                  <a href={`mailto:${site.email}`} className="link-underline [overflow-wrap:anywhere]">
                    {site.email}
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-ink/20 pt-6 text-sm text-ink-soft md:flex-row md:items-center md:justify-between">
          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-5 gap-y-2">
              {nav.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className="hover:text-ink hover:underline">
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <p>
            © {year} {site.name}. Warm regards and toodles! <span className="mx-1">·</span> Company NTN {site.ntn}
          </p>
        </div>
      </div>
    </footer>
  );
}
