// Catalogue shown on /merchandise. Photos are from past EventroneX projects.
// Prices aren't published yet — every item quotes on request until real
// SKUs/prices are supplied, then add a `priceFrom` field here.

export type MerchItem = {
  slug: string;
  name: string;
  blurb: string;
  categories: string[];
  photo: string;
  photoAlt: string;
};

export const merchCategories = [
  "Branded corporate goodies",
  "Promotional merchandise",
  "Customized gift boxes",
  "Welcome kits",
  "Employee gifts",
  "Event giveaways",
  "Personalized merchandise",
] as const;

export const merchItems: MerchItem[] = [
  {
    slug: "everyday-essentials-kit",
    name: "Everyday Essentials Kit",
    blurb: "A branded tote, bottle, notebook and reusable cup: the goodie bag people actually keep using at their desk.",
    categories: ["Branded corporate goodies", "Event giveaways", "Welcome kits"],
    photo: "/images/projects/merchandise/event-01.jpg",
    photoAlt: "Branded tote, bottle, notebook and reusable cup flat lay",
  },
  {
    slug: "welcome-kit-set",
    name: "Welcome Kit Set",
    blurb: "Tote bag, mug, bottle and pouch, bundled together as a warm first-day or first-session welcome kit.",
    categories: ["Welcome kits", "Employee gifts", "Customized gift boxes"],
    photo: "/images/projects/merchandise/event-02.jpg",
    photoAlt: "Tote bag, mug, bottle and pouch on a yellow background",
  },
  {
    slug: "stationery-set",
    name: "Branded Stationery Set",
    blurb: "A mint-green set of pens, a tin case and a bottle, personalized for conferences, workshops and client gifting.",
    categories: ["Personalized merchandise", "Promotional merchandise"],
    photo: "/images/projects/merchandise/event-03.jpg",
    photoAlt: "Mint-green stationery set with pens, tin and bottle",
  },
  {
    slug: "corporate-gift-box",
    name: "Corporate Gift Box",
    blurb: "Hoodie, cap, socks, notebook and tote in one curated box: our go-to for leadership and client gifting.",
    categories: ["Customized gift boxes", "Employee gifts", "Branded corporate goodies"],
    photo: "/images/projects/merchandise/event-04.png",
    photoAlt: "Corporate gift kit with hoodie, cap, socks, notebook and tote",
  },
  {
    slug: "custom-jars-favors",
    name: "Custom Jars & Favors",
    blurb: "Branded jars packed in a gift box with a kraft paper bag: a favorite summit and wedding favor.",
    categories: ["Event giveaways", "Personalized merchandise", "Customized gift boxes"],
    photo: "/images/projects/startup-summit-2025-gb/goodies-01.jpg",
    photoAlt: "Branded summit jars in a gift box with a kraft paper bag",
  },
];

export const getMerchItem = (slug: string) => merchItems.find((m) => m.slug === slug);
