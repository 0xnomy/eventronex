"use client";

import { useId, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { budgetRanges, cities, contactSchema, eventTypes, guestRanges, type ContactData } from "@/lib/contact-schema";
import { site } from "@/content/site";
import { cn } from "@/lib/cn";
import { Doodle } from "./Doodle";

type Errors = Partial<Record<string, string>>;
type Status = "idle" | "sent";

/** Turns the inquiry into a plain-text message for WhatsApp or email. No server or mailbox involved. */
function inquiryText(d: ContactData) {
  const rows: [string, string | undefined][] = [
    ["Name", d.name],
    ["Email", d.email],
    ["Phone", d.phone],
    ["Event type", d.eventType],
    ["City", d.city || undefined],
    ["Tentative date", d.date || undefined],
    ["Approx. guests", d.guests || undefined],
    ["Budget (PKR)", d.budget || undefined],
  ];
  const lines = rows.filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`);
  return [`Hi ${site.name}! New event inquiry:`, "", ...lines, ...(d.message ? ["", d.message] : [])].join("\n");
}

const whatsappLink = (text: string) => `https://wa.me/${site.whatsapp.number}?text=${encodeURIComponent(text)}`;
const mailLink = (subject: string, body: string) =>
  `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

const input =
  "mt-1.5 block w-full rounded-md border-2 border-ink/80 bg-white px-3.5 py-3 text-base text-ink placeholder:text-ink/45 transition-shadow focus:border-ink focus:shadow-[3px_3px_0_var(--highlight)] focus:outline-none aria-[invalid=true]:border-logo-coral";

function Field({
  label,
  name,
  error,
  required,
  hint,
  children,
}: {
  label: string;
  name: string;
  error?: string;
  required?: boolean;
  hint?: string;
  children: (props: { id: string; "aria-invalid": boolean; "aria-describedby"?: string }) => React.ReactNode;
}) {
  const id = useId();
  const errId = `${id}-err`;
  const hintId = `${id}-hint`;
  const describedBy = [error ? errId : null, hint ? hintId : null].filter(Boolean).join(" ") || undefined;
  return (
    <div>
      <label htmlFor={id} className="font-semibold">
        {label}
        {required ? <span aria-hidden className="text-logo-coral"> *</span> : <span className="font-normal text-ink-soft"> (optional)</span>}
      </label>
      {children({ id, "aria-invalid": !!error, "aria-describedby": describedBy })}
      {hint && !error && (
        <p id={hintId} className="mt-1 text-sm text-ink-soft">
          {hint}
        </p>
      )}
      {error && (
        <p id={errId} className="mt-1 text-sm font-semibold text-[#b3261e]" data-field={name}>
          {error}
        </p>
      )}
    </div>
  );
}

export function InquiryForm({ className }: { className?: string }) {
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [links, setLinks] = useState({ whatsapp: "", email: "" });

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries()) as Record<string, string>;
    const parsed = contactSchema.safeParse(data);
    if (!parsed.success) {
      // A filled honeypot means a bot: quietly do nothing.
      if (parsed.error.issues.some((i) => i.path[0] === "website")) return;
      const next: Errors = {};
      for (const issue of parsed.error.issues) {
        const k = String(issue.path[0]);
        if (!next[k]) next[k] = issue.message;
      }
      setErrors(next);
      const first = form.querySelector<HTMLElement>(`[name="${Object.keys(next)[0]}"]`);
      first?.focus();
      return;
    }
    setErrors({});
    const d = parsed.data;
    const text = inquiryText(d);
    const subject = `New inquiry: ${d.eventType}${d.city ? ` in ${d.city}` : ""} from ${d.name}`;
    setLinks({ whatsapp: whatsappLink(text), email: mailLink(subject, text) });
    window.open(whatsappLink(text), "_blank", "noopener,noreferrer");
    form.reset();
    setStatus("sent");
  }

  return (
    <div className={cn("relative", className)}>
      <AnimatePresence mode="wait" initial={false}>
        {status === "sent" ? (
          <motion.div
            key="thanks"
            initial={{ opacity: 0, rotate: -3, scale: 0.95 }}
            animate={{ opacity: 1, rotate: -1, scale: 1 }}
            className="flex min-h-[28rem] flex-col items-center justify-center text-center"
            role="status"
            tabIndex={-1}
            ref={(el) => el?.focus()}
          >
            <Doodle name="heart" trigger="mount" color="var(--logo-coral)" strokeWidth={4} className="h-28 w-28" duration={1.2} />
            <p className="hand-title mt-6 text-5xl sm:text-6xl">Almost there! Hit send in WhatsApp ♥</p>
            <p className="mt-4 text-ink-soft">
              We&apos;ve put your details into a WhatsApp message. If it didn&apos;t open, use one of these:
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <a href={links.whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-yellow">
                Open WhatsApp
              </a>
              <a href={links.email} className="btn btn-ghost">
                Send by email instead
              </a>
            </div>
            <button type="button" onClick={() => setStatus("idle")} className="mt-6 text-sm underline">
              Send another inquiry
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            noValidate
            onSubmit={onSubmit}
            exit={{ opacity: 0, y: -10 }}
            className="grid gap-5 sm:grid-cols-2"
            aria-label="Event inquiry"
          >
            {/* Honeypot: hidden from people and assistive tech */}
            <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
              <label>
                Leave this empty
                <input type="text" name="website" tabIndex={-1} autoComplete="off" defaultValue="" />
              </label>
            </div>

            <Field label="Your name" name="name" required error={errors.name}>
              {(p) => <input {...p} name="name" autoComplete="name" className={input} />}
            </Field>
            <Field label="Email" name="email" required error={errors.email}>
              {(p) => <input {...p} name="email" type="email" autoComplete="email" inputMode="email" className={input} />}
            </Field>
            <Field label="Phone / WhatsApp" name="phone" required error={errors.phone} hint="e.g. 0348 5139418">
              {(p) => <input {...p} name="phone" type="tel" autoComplete="tel" inputMode="tel" placeholder="+92 3XX XXXXXXX" className={input} />}
            </Field>
            <Field label="Event type" name="eventType" required error={errors.eventType}>
              {(p) => (
                <select {...p} name="eventType" defaultValue="" className={input}>
                  <option value="" disabled>
                    Choose one…
                  </option>
                  {eventTypes.map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
              )}
            </Field>
            <Field label="City" name="city" error={errors.city}>
              {(p) => (
                <select {...p} name="city" defaultValue="" className={input}>
                  <option value="">Select a city</option>
                  {cities.map((c) => (
                    <option key={c}>{c}</option>
                  ))}
                </select>
              )}
            </Field>
            <Field label="Tentative date" name="date" error={errors.date}>
              {(p) => <input {...p} name="date" type="date" className={input} />}
            </Field>
            <Field label="Approx. guests" name="guests" error={errors.guests}>
              {(p) => (
                <select {...p} name="guests" defaultValue="" className={input}>
                  <option value="">Select a range</option>
                  {guestRanges.map((g) => (
                    <option key={g}>{g}</option>
                  ))}
                </select>
              )}
            </Field>
            <Field label="Budget range (PKR)" name="budget" error={errors.budget}>
              {(p) => (
                <select {...p} name="budget" defaultValue="" className={input}>
                  <option value="">Select a range</option>
                  {budgetRanges.map((b) => (
                    <option key={b}>{b}</option>
                  ))}
                </select>
              )}
            </Field>
            <div className="sm:col-span-2">
              <Field label="Tell us about your event" name="message" error={errors.message}>
                {(p) => (
                  <textarea
                    {...p}
                    name="message"
                    rows={5}
                    placeholder="Theme ideas, must-haves, the vibe you're dreaming of…"
                    className={input}
                  />
                )}
              </Field>
            </div>

            <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center">
              <button type="submit" className="btn btn-yellow -rotate-1">
                Send via WhatsApp
                <Doodle name="arrow" strokeWidth={8} className="h-4 w-8" trigger="mount" />
              </button>
              <p className="text-sm text-ink-soft">
                Opens WhatsApp with your details filled in. Prefer email?{" "}
                <a href={`mailto:${site.email}`} className="underline">
                  {site.email}
                </a>
              </p>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
