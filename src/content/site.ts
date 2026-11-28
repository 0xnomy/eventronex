// Single source of truth for company details. Edit here, it updates everywhere.

export type Office = {
  city: string;
  label: string;
  address: string[];
  mapsUrl: string;
  postalCode?: string;
};

const mapsSearch = (q: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;

export const site = {
  name: "EventroneX",
  tagline: "We Imagine. We Design. We Execute.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://eventronex.com",
  description:
    "EventroneX is an event management company in Islamabad, Rawalpindi, Lahore and Karachi: corporate events, conferences, birthdays, exhibition stalls, brand activations, digital marketing and customized merchandise, with services nationwide. Get a quote on WhatsApp.",
  about:
    "EventroneX is a full-service event management and marketing company that brings brands to life through creative experiences and strategic communication. From corporate events and conferences to integrated marketing campaigns and customized brand merchandise, we combine creativity, strategy and seamless execution to deliver experiences that connect brands with their audiences. We operate in Islamabad, Lahore and Karachi and provide services nationwide.",
  /** Short version of `about` for small screens. */
  aboutShort:
    "EventroneX is a full-service event management and marketing company. From corporate events and conferences to campaigns and branded merchandise, we bring brands to life in Islamabad, Lahore, Karachi and nationwide.",
  email: "eventronex@gmail.com",
  phones: [
    { display: "+92 348 5139418", tel: "+923485139418" },
    { display: "+92 317 7971318", tel: "+923177971318" },
  ],
  whatsapp: {
    number: "923485139418",
    message: "Hi EventroneX! I'd like a quote for my event.",
  },
  ntn: "6523367-5",
  social: {
    youtube: "https://www.youtube.com/@eventronex",
    // TODO: confirm the Instagram handle
    instagram: "https://www.instagram.com/eventronex",
  },
  offices: [
    {
      city: "Karachi",
      label: "Karachi",
      address: ["Apartment 8, Building 36C", "Bukhari Commercial, DHA", "Karachi 75600"],
      postalCode: "75600",
      mapsUrl: mapsSearch("Bukhari Commercial, DHA Phase 6, Karachi 75600"),
    },
    {
      city: "Lahore",
      label: "Lahore",
      address: ["House 219, Street 4, U-Block", "DHA Phase 2", "Lahore"],
      mapsUrl: mapsSearch("U Block, DHA Phase 2, Lahore"),
    },
    {
      city: "Rawalpindi",
      label: "Rawalpindi / Islamabad",
      address: ["Office 1-C, Mona Shopping Center", "Satellite Town", "Rawalpindi"],
      mapsUrl: mapsSearch("Mona Shopping Center, Satellite Town, Rawalpindi"),
    },
  ] satisfies Office[],
} as const;

/** WhatsApp deep link with a pre-filled message (defaults to the generic quote request). */
export const waHref = (message: string = site.whatsapp.message, number: string = site.whatsapp.number) =>
  `https://wa.me/${number.replace(/\D/g, "")}?text=${encodeURIComponent(message)}`;

export const whatsappHref = waHref();

export const nav = [
  { href: "/work", label: "Work" },
  { href: "/services", label: "Services" },
  { href: "/merchandise", label: "Merch" },
  { href: "/blog", label: "Blog" },
  { href: "/about", label: "About" },
  { href: "/process", label: "Process" },
  { href: "/contact", label: "Contact" },
] as const;
