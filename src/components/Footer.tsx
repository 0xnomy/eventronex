"use client";

import Link from "next/link";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { nav, site, whatsappHref } from "@/content/site";
import { landings } from "@/content/landing";
import { Scramble } from "./fx/Scramble";

const WORD = "EVENTRONEX";

export function Footer() {
  const year = new Date().getFullYear();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-30%", "0%"]);

  return (
    <footer ref={ref} className="relative overflow-hidden border-t border-line bg-ink">
      <motion.div style={{ y }}>
        <div className="shell pb-10 pt-20">
          <div className="grid gap-14 lg:grid-cols-[1.1fr_2fr]">
            <div>
              <p className="max-w-sm text-lg leading-relaxed text-bone-soft">
                Event management and marketing solutions, from Karachi, Lahore and Islamabad to anywhere in Pakistan.
              </p>
              <ul className="mt-8 flex flex-wrap gap-2">
                {[
                  { label: "Instagram", href: site.social.instagram },
                  { label: "YouTube", href: site.social.youtube },
                  { label: "WhatsApp", href: whatsappHref },
                ].map((s) => (
                  <li key={s.label}>
                    <a href={s.href} target="_blank" rel="noopener noreferrer" className="btn btn-line min-h-0 py-2 text-bone">
                      <span>{s.label}</span>
                      <span aria-hidden>↗</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid gap-10 sm:grid-cols-2 md:grid-cols-[1fr_1fr_1fr_1.25fr]">
              {site.offices.map((o) => (
                <address key={o.city} className="not-italic">
                  <h2>
                    <Scramble text={o.label} className="text-hot" />
                  </h2>
                  <p className="mt-4 text-[0.95rem] leading-relaxed text-bone">
                    {o.address.map((l) => (
                      <span key={l} className="block">
                        {l}
                      </span>
                    ))}
                  </p>
                  <a href={o.mapsUrl} target="_blank" rel="noopener noreferrer" className="link-u label mt-1 inline-flex min-h-11 items-center text-bone-soft">
                    Open in Maps ↗
                  </a>
                </address>
              ))}
              <div>
                <h2>
                  <Scramble text="Say hello" className="text-hot" />
                </h2>
                <ul className="mt-2 text-[0.95rem]">
                  {site.phones.map((p) => (
                    <li key={p.tel}>
                      <a href={`tel:${p.tel}`} className="link-u inline-flex min-h-11 items-center">
                        {p.display}
                      </a>
                    </li>
                  ))}
                  <li>
                    <a href={`mailto:${site.email}`} className="link-u inline-flex min-h-11 items-center [overflow-wrap:anywhere]">
                      {site.email}
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <nav aria-label="Event services by city" className="mt-16 border-t border-line pt-8">
            <ul className="flex flex-wrap gap-x-6 gap-y-1">
              {landings.map((l) => (
                <li key={l.slug}>
                  <Link href={`/${l.slug}`} className="link-u inline-flex min-h-11 items-center text-bone transition-colors hover:text-hot">
                    {l.linkLabel}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="mt-8 flex flex-col gap-4 border-t border-line pt-6 md:flex-row md:items-center md:justify-between">
            <nav aria-label="Footer">
              <ul className="flex flex-wrap gap-x-5 gap-y-2">
                {[...nav, { href: "/terms", label: "Terms" }, { href: "/privacy", label: "Privacy" }].map((n) => (
                  <li key={n.href}>
                    <Link href={n.href} className="label inline-flex min-h-11 items-center text-bone-soft transition-colors hover:text-hot">
                      {n.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <p className="label text-bone-soft">
              © {year} {site.name}. Warm regards and toodles! <span className="mx-1">·</span> Company NTN {site.ntn}
            </p>
          </div>
        </div>

        <div aria-hidden className="select-none overflow-hidden pb-24 md:pb-4">
          <p className="display-wide flex justify-between px-3 text-[10.6vw] leading-[0.8] text-bone">
            {WORD.split("").map((ch, i) => (
              <motion.span
                key={i}
                className="inline-block transition-colors duration-300 hover:text-hot"
                initial={{ y: "100%" }}
                whileInView={{ y: "0%" }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.04, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              >
                {ch}
              </motion.span>
            ))}
          </p>
        </div>
      </motion.div>
    </footer>
  );
}
