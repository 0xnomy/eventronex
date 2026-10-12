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
  tagline: "Planning Experiences",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://eventronex.com",
  description:
    "EventroneX is an event management, production and digital marketing agency planning weddings, corporate events, brand activations and exhibitions across Lahore, Karachi and Islamabad, with services nationwide.",
  about:
    "We at EventroneX are event creators with a passion for perfection, attention to detail and willingness to go an extra mile to create personalized experiences for our clients. We operate in three big cities, Islamabad, Lahore and Karachi, and provide services nationwide. Our innovative approach and meticulous planning ensure every detail is perfect, leaving you with unforgettable moments to cherish.",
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
  companyProfilePdf: "/eventronex-company-profile.pdf",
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

export const whatsappHref = `https://wa.me/${site.whatsapp.number}?text=${encodeURIComponent(
  site.whatsapp.message,
)}`;

export const nav = [
  { href: "/work", label: "Work" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/process", label: "Process" },
  { href: "/contact", label: "Contact" },
] as const;
