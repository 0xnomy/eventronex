export type ServiceIcon = "megaphone" | "calendar" | "spotlight" | "pen" | "gift" | "sparkle" | "chat";

export type Service = {
  id: string;
  title: string;
  icon: ServiceIcon;
  blurb: string;
  items: string[];
  photo: string;
  photoAlt: string;
  projects: string[]; // project slugs that show this pillar in action
  /** Optional dedicated page this service's "Learn more" link should point to, instead of /services#id. */
  href?: string;
};

export const services: Service[] = [
  {
    id: "event-management",
    title: "Event Management & Execution",
    icon: "calendar",
    blurb:
      "End-to-end planning, concept development, production, logistics and on-ground execution for corporate events, conferences, summits, product launches and exhibitions.",
    items: [
      "End-to-end event planning",
      "Concept development",
      "Production",
      "Logistics",
      "On-ground execution",
      "Corporate events",
      "Conferences and summits",
      "Product launches",
      "Exhibitions",
      "Birthday parties and private celebrations",
    ],
    photo: "/images/projects/startup-summit-2025-gb/event-04.jpg",
    photoAlt: "Wide view of the finished Startup Summit stage with truss lights and LED backdrop",
    projects: ["startup-summit-2025-gb", "startup-summit-2024-karachi", "akdn-mou-serena", "terichmir-expedition-2025", "bmun-2023", "weddings"],
  },
  {
    id: "event-design-production",
    title: "Event Design & Production",
    icon: "spotlight",
    blurb:
      "Creative concepts, stage design, 3D visualization, event branding, fabrication and production that transform spaces into engaging experiences.",
    items: [
      "Creative concepts",
      "Stage design",
      "3D visualization",
      "Event branding",
      "Fabrication",
      "Production",
    ],
    photo: "/images/projects/startup-summit-2025-gb/layout-3d-05-render.jpg",
    photoAlt: "3D render of the main stage with truss lighting, LED backdrop and panel chairs",
    projects: ["startup-summit-2025-gb", "terichmir-expedition-2025", "michelin-expo-lahore", "pak-punjab-tyres-store"],
  },
  {
    id: "digital-marketing",
    title: "Digital Marketing & Campaigns",
    icon: "megaphone",
    blurb:
      "Strategic digital campaigns, social media marketing, content creation, online advertising and audience engagement to strengthen brand presence.",
    items: [
      "Strategic digital campaigns",
      "Social media marketing",
      "Content creation",
      "Online advertising",
      "Audience engagement",
    ],
    photo: "/images/projects/startup-summit-2024-karachi/design-collateral-01.jpg",
    photoAlt: "Collage of Startup Summit speaker cards in purple and pink",
    projects: ["startup-summit-2025-gb", "startup-summit-2024-karachi", "built-by-her", "islamabad-street-food-festival"],
  },
  {
    id: "branding-creative",
    title: "Branding & Creative Solutions",
    icon: "pen",
    blurb:
      "Brand identity, campaign concepts, graphic design, promotional materials and visual communication that make brands stand out.",
    items: [
      "Brand identity",
      "Campaign concepts",
      "Graphic design",
      "Promotional materials",
      "Visual communication",
    ],
    photo: "/images/projects/pak-punjab-tyres-store/vision-3d-02.jpg",
    photoAlt: "Brand identity board: logo, storefront, colours and typefaces",
    projects: ["pak-punjab-tyres-store", "islamabad-street-food-festival", "built-by-her", "startup-summit-2025-gb"],
  },
  {
    id: "merchandise-gifts",
    title: "Customized Merchandise & Corporate Gifts",
    icon: "gift",
    blurb:
      "Branded goodies and personalized merchandise designed to showcase your brand and leave a lasting impression.",
    items: [
      "Branded corporate goodies",
      "Promotional merchandise",
      "Customized gift boxes",
      "Welcome kits",
      "Employee gifts",
      "Event giveaways",
      "Personalized merchandise",
    ],
    photo: "/images/projects/merchandise/event-04.png",
    photoAlt: "Corporate gift kit with hoodie, cap, socks, notebook and tote",
    projects: ["merchandise", "startup-summit-2025-gb", "built-by-her"],
    href: "/merchandise",
  },
  {
    id: "brand-activations",
    title: "Brand Activations & Experiential Marketing",
    icon: "sparkle",
    blurb:
      "Interactive brand experiences, promotional activations and customized campaigns that engage audiences and build meaningful connections.",
    items: [
      "Interactive brand experiences",
      "Promotional activations",
      "Customized campaigns",
      "Audience engagement",
    ],
    photo: "/images/projects/michelin-expo-lahore/event-02.jpg",
    photoAlt: "Blue ‘Spin to Win’ prize wheel beside stacked MICHELIN tyres",
    projects: ["michelin-expo-lahore", "islamabad-street-food-festival", "startup-summit-2024-karachi"],
  },
  {
    id: "corporate-communications",
    title: "Corporate Communications & Promotions",
    icon: "chat",
    blurb:
      "Integrated communication strategies, promotional campaigns and marketing solutions tailored to your organizational goals.",
    items: [
      "Integrated communication strategies",
      "Promotional campaigns",
      "Marketing solutions",
    ],
    photo: "/images/projects/akdn-mou-serena/event-02.jpg",
    photoAlt: "Speaker at a podium before the Catalyzing Inclusive Growth backdrop",
    projects: ["akdn-mou-serena", "built-by-her", "terichmir-expedition-2025"],
  },
];
