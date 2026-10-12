export type ServiceIcon = "megaphone" | "calendar" | "spotlight";

export type Service = {
  id: string;
  title: string;
  icon: ServiceIcon;
  blurb: string;
  items: string[];
  photo: string;
  photoAlt: string;
  projects: string[]; // project slugs that show this pillar in action
};

export const services: Service[] = [
  {
    id: "digital-marketing",
    title: "Digital Marketing",
    icon: "megaphone",
    blurb: "Get people talking before the doors open, and keep them talking after the lights go down.",
    items: [
      "Content development and production",
      "SEO",
      "Design",
      "Marketing strategy",
      "Social media marketing",
      "Influencer marketing",
      "PR management",
    ],
    photo: "/images/projects/startup-summit-2024-karachi/design-collateral-01.jpg",
    photoAlt: "Collage of Startup Summit speaker cards in purple and pink",
    projects: ["startup-summit-2025-gb", "islamabad-street-food-festival", "built-by-her", "merchandise"],
  },
  {
    id: "event-management",
    title: "Event Management",
    icon: "calendar",
    blurb: "From the first doodle to the last guest home: concept, venue, vendors, budget and every minute in between.",
    items: [
      "Event concept and design",
      "Venue selection",
      "Vendor coordination",
      "Budget management",
      "Event planning and logistics",
      "Event production",
      "On-site coordination",
      "Themed event designs",
      "Corporate event planning",
      "Wedding planning",
    ],
    photo: "/images/projects/weddings/event-04.jpg",
    photoAlt: "Candle-lined wedding aisle under hanging white flowers and chandeliers",
    projects: ["weddings", "terichmir-expedition-2025", "akdn-mou-serena", "bmun-2023", "built-by-her"],
  },
  {
    id: "production",
    title: "Production",
    icon: "spotlight",
    blurb: "Stages, screens, sound and light, built safely and run like clockwork.",
    items: [
      "Audio, light and video production",
      "Staging and set design",
      "Rigging and trussing",
      "Talent and speaker management",
      "Health and safety compliance",
      "Event coverage",
    ],
    photo: "/images/projects/startup-summit-2024-karachi/event-06.jpg",
    photoAlt: "LED stage glowing purple with a Startup Pitch Battle screen",
    projects: ["startup-summit-2025-gb", "startup-summit-2024-karachi", "michelin-expo-lahore", "terichmir-expedition-2025"],
  },
];
