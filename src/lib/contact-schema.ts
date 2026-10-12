import { z } from "zod";

export const eventTypes = [
  "Wedding",
  "Corporate",
  "Commercial",
  "Brand activation",
  "Production only",
  "Digital marketing",
  "Other",
] as const;

export const cities = ["Lahore", "Karachi", "Islamabad", "Rawalpindi", "Other city"] as const;

export const guestRanges = ["Under 50", "50–150", "150–300", "300–600", "600+", "Not sure yet"] as const;

export const budgetRanges = [
  "Under PKR 500k",
  "PKR 500k – 1.5M",
  "PKR 1.5M – 3M",
  "PKR 3M – 6M",
  "PKR 6M+",
  "Not sure yet",
] as const;

/** Pakistani mobile or landline: +92 / 0092 / 0 followed by 9–10 digits. */
const pkPhone = /^(?:\+92|0092|0)[1-9]\d{8,9}$/;
const optional = <T extends z.ZodType>(s: T) => z.union([s, z.literal("")]).optional();

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please tell us your name").max(100),
  email: z.email("Please enter a valid email").max(200),
  phone: z
    .string()
    .trim()
    .transform((v) => v.replace(/[\s\-()]/g, ""))
    .refine((v) => pkPhone.test(v), "Use a Pakistani number, e.g. 0348 5139418 or +92 348 5139418"),
  eventType: z.enum(eventTypes, { error: "Pick an event type" }),
  city: optional(z.enum(cities)),
  date: optional(z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Pick a date")),
  guests: optional(z.enum(guestRanges)),
  budget: optional(z.enum(budgetRanges)),
  message: z.string().trim().max(3000, "That's a lot of doodling! Keep it under 3000 characters").optional(),
  // Honeypot: real people never see or fill this.
  website: z.string().max(0).optional(),
});

export type ContactInput = z.input<typeof contactSchema>;
export type ContactData = z.output<typeof contactSchema>;
