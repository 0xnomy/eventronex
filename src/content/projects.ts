export const categories = [
  "Weddings",
  "Corporate",
  "Commercial",
  "Spatial & Retail",
  "Design & Merch",
] as const;

export type Category = (typeof categories)[number];

export type Project = {
  slug: string;
  title: string;
  /** Short name used on brush tags where the full title is too long. */
  shortTitle?: string;
  client?: string;
  partners?: string[];
  category: Category;
  city?: string;
  venue?: string;
  year?: string;
  /** ISO date (or year-month) the event took place, when known. */
  date?: string;
  tagline?: string;
  summary: string; // 1–2 sentences
  whatWeDid: string[]; // scope bullets
  cover: string; // image path
  coverAlt: string;
  vision?: string[]; // 3D renders / concepts
  execution?: string[]; // real photos of the result
  collateral?: string[]; // printed / digital designs
  gallery: string[]; // remaining photos
  /** Matched render ↔ photo pairs for the Vision → Execution slider. */
  comparisons?: { vision: string; execution: string; caption?: string }[];
  links?: { label: string; href: string }[];
  /** Vertical reels (Instagram-style), autoplayed muted on the case-study page. */
  videos?: { src: string; poster: string; label: string }[];
  featured?: boolean;
  brush?: "purple" | "pink" | "blue";
};

const img = (slug: string) => (file: string) => `/images/projects/${slug}/${file}`;
const range = (prefix: string, from: number, to: number, ext = "jpg") =>
  Array.from({ length: to - from + 1 }, (_, i) => `${prefix}-${String(from + i).padStart(2, "0")}.${ext}`);

const gb = img("startup-summit-2025-gb");
const khi = img("startup-summit-2024-karachi");
const mich = img("michelin-expo-lahore");
const ppt = img("pak-punjab-tyres-store");
const bbh = img("built-by-her");
const akdn = img("akdn-mou-serena");
const ter = img("terichmir-expedition-2025");
const bmun = img("bmun-2023");
const isb = img("islamabad-street-food-festival");
const wed = img("weddings");
const merch = img("merchandise");
const pw = img("pakwheels-auto-show-2026");

export const projects: Project[] = [
  {
    slug: "pakwheels-auto-show-2026-leao-tire",
    title: "Leao Tire booth at PakWheels Auto Show 2026, Lahore",
    shortTitle: "PakWheels Auto Show 2026",
    client: "Leao Tire",
    partners: ["Pak Punjab Tyres"],
    category: "Commercial",
    city: "Lahore",
    venue: "Expo Center Lahore",
    year: "2026",
    date: "2026-11",
    tagline: "Built for a better journey",
    summary:
      "A three-day brand activation for Leao Tire and Pak Punjab Tyres at PakWheels Auto Show 2026 in Lahore. We designed and built the booth, then ran the marketing around it: a lion-mascot feature wall, tyre displays, a spin-the-wheel game and on-site reels that kept the stand busy, on the floor and online, for all three days.",
    whatWeDid: [
      "Exhibition booth design and fabrication at Expo Center Lahore",
      "Booth build and setup ahead of opening day",
      "Leao Tire lion-mascot feature wall and “Global Presence” product graphics",
      "Tyre display plinths and branded counter",
      "Interactive spin-the-wheel prize activation for visitors",
      "Three days of event marketing: on-site reels and social content with @leaotiresofficial and @pakpunjabtyres",
    ],
    cover: pw("event-01.jpg"),
    coverAlt: "Finished Leao Tire and Pak Punjab Tyres booth at PakWheels Auto Show 2026 with tyre displays and a Global Presence wall",
    execution: [pw("event-01.jpg"), pw("event-02.jpg"), pw("event-03.jpg"), pw("event-04.jpg"), pw("event-05.jpg"), pw("event-06.jpg")],
    gallery: [],
    videos: [
      { src: pw("video-04.mp4"), poster: pw("video-04-poster.jpg"), label: "Booth tour with the host" },
      { src: pw("video-05.mp4"), poster: pw("video-05-poster.jpg"), label: "The finished booth" },
      { src: pw("video-03.mp4"), poster: pw("video-03-poster.jpg"), label: "Crowds at the stand" },
      { src: pw("video-01.mp4"), poster: pw("video-01-poster.jpg"), label: "The build" },
      { src: pw("video-02.mp4"), poster: pw("video-02-poster.jpg"), label: "Setting up" },
    ],
    featured: true,
    brush: "blue",
  },
  {
    slug: "startup-summit-2025-gb",
    title: "Startup Summit 2025, Gilgit-Baltistan",
    shortTitle: "Startup Summit 2025",
    client: "Accelerate Prosperity",
    partners: ["Government of Canada", "KfW"],
    category: "Corporate",
    city: "Gilgit",
    venue: "Ramada by Wyndham, Gilgit",
    year: "2025",
    tagline: "Celebrating the Power of Ideas",
    summary:
      "A full-scale startup summit in the mountains of Gilgit-Baltistan, taken from a 3D layout on our screens to a glowing stage, exhibition tents and workshop rooms. We designed the look, built the venue and ran the day so founders could focus on their pitch.",
    whatWeDid: [
      "3D venue layout and stage design (our “Layout Vision”)",
      "Complete design collateral: speaker cards, Startup Pitch Battle, Innovation Showcase and workshop posters, “Registrations closed” creatives",
      "Stage, LED backdrop and neon branding",
      "Exhibition stalls and branded tents for the startup showcase",
      "On-site execution at the hotel venue, including panel sessions and workshops",
      "Branded goodies: summit jars and kraft gift bags",
    ],
    cover: gb("event-01.jpg"),
    coverAlt: "Purple-lit Startup Summit stage with white chairs and a Gilgit skyline backdrop",
    vision: [
      gb("layout-3d-05-render.jpg"),
      gb("layout-3d-02-render.jpg"),
      gb("layout-3d-01-render.jpg"),
      gb("layout-3d-04-render.jpg"),
      gb("layout-3d-03-render.jpg"),
    ],
    execution: [gb("event-04.jpg"), gb("event-01.jpg"), gb("event-03.jpg"), gb("event-05.jpg"), gb("event-06.jpg"), gb("event-16.jpg")],
    collateral: range("design-collateral", 1, 12).map(gb),
    gallery: [
      gb("event-02.jpg"),
      gb("event-10.jpg"),
      gb("event-11.jpg"),
      gb("event-12.jpg"),
      gb("event-13.jpg"),
      gb("event-14.jpg"),
      gb("event-15.jpg"),
      gb("event-17.jpg"),
      gb("event-18.jpg"),
      gb("event-19.jpg"),
      gb("event-20.jpg"),
      gb("event-21.jpg"),
      gb("goodies-01.jpg"),
      gb("goodies-02.jpg"),
      gb("event-07.jpg"),
    ],
    comparisons: [
      { vision: gb("layout-3d-05-render.jpg"), execution: gb("event-04.jpg"), caption: "Main stage" },
      { vision: gb("layout-3d-04-render.jpg"), execution: gb("event-16.jpg"), caption: "Showcase tents" },
    ],
    featured: true,
    brush: "purple",
  },
  {
    slug: "startup-summit-2024-karachi",
    title: "Startup Summit 2024, Karachi",
    shortTitle: "Startup Summit 2024",
    client: "Accelerate Prosperity",
    partners: ["Sarmayacar"],
    category: "Corporate",
    city: "Karachi",
    year: "2024",
    tagline: "Celebrating the Power of Ideas",
    summary:
      "A high-energy summit for founders and investors in Karachi, with a wall-to-wall LED stage, headline sessions and a buzzing startup showcase floor. We produced the stage, the speaker creatives and the exhibition area.",
    whatWeDid: [
      "LED stage production with branded stage fascia",
      "Speaker cards and session creatives",
      "Stage and screen setup for sessions including “Riding the Green Wave: Seizing Opportunities in Climate Finance” and “Leadership Essentials”",
      "Startup Pitch Battle stage moments",
      "Exhibition and Innovation Showcase area for startups",
    ],
    cover: khi("event-02.jpg"),
    coverAlt: "Panel on stage under a giant LED screen reading Riding the Green Wave",
    collateral: [khi("design-collateral-01.jpg")],
    execution: [khi("event-02.jpg"), khi("event-01.jpg"), khi("event-05.jpg"), khi("event-06.jpg"), khi("event-08.jpg")],
    gallery: [khi("event-03.jpg"), khi("event-04.jpg"), khi("event-07.jpg"), khi("event-09.jpg"), khi("event-10.jpg"), khi("event-11.jpg")],
    featured: true,
    brush: "blue",
  },
  {
    slug: "michelin-expo-lahore",
    title: "MICHELIN booth at Expo Center Lahore",
    shortTitle: "MICHELIN Expo Lahore",
    client: "Pak Punjab Tyres",
    partners: ["MICHELIN"],
    category: "Commercial",
    city: "Lahore",
    venue: "Expo Center Lahore",
    tagline: "Spin the wheel & win exciting prizes",
    summary:
      "A brand-activation booth for Pak Punjab Tyres presenting MICHELIN, designed in 3D first and then built to match. Tyre displays, a “Spin & Win” wheel and an interactive media wall kept the stall busy all show long.",
    whatWeDid: [
      "3D booth concept and design",
      "Fabrication and build at Expo Center Lahore",
      "MICHELIN tyre display plinths",
      "Interactive “Spin & Win” prize wheel",
      "“Insert USB to play” media wall",
      "MICHELIN Man standees, roll-ups and floor graphics",
    ],
    cover: mich("event-01.jpg"),
    coverAlt: "Finished Pak Punjab Tyres and MICHELIN booth with tyre displays and a spin wheel",
    vision: [mich("vision-3d-01.jpg")],
    execution: [mich("event-01.jpg"), mich("event-02.jpg"), mich("event-03.jpg"), mich("event-04.jpg"), mich("event-05.jpg")],
    gallery: [],
    comparisons: [{ vision: mich("vision-3d-01.jpg"), execution: mich("event-01.jpg"), caption: "The booth" }],
    featured: true,
    brush: "blue",
  },
  {
    slug: "pak-punjab-tyres-store",
    title: "Pak Punjab Tyres: store revamp and remodelling",
    shortTitle: "Pak Punjab Tyres store",
    client: "Pak Punjab Tyres",
    category: "Spatial & Retail",
    tagline: "Protecting Your Journey",
    summary:
      "A brand refresh and showroom remodel for a tyre house established in 1948. We reworked the identity in charcoal grey and golden yellow, imagined the store in 3D, then delivered a showroom where MICHELIN and Continental ranges take centre stage.",
    whatWeDid: [
      "Brand identity refresh: “Protecting Your Journey”, charcoal grey and golden yellow, Plus Jakarta and Clash Display type",
      "3D store concept and interior layout",
      "Tyre wall and brand display fixtures for MICHELIN and Continental",
      "Customer lounge and service desk design",
      "Execution of the completed showroom",
    ],
    cover: ppt("event-02.jpg"),
    coverAlt: "Remodelled Pak Punjab Tyres showroom with lounge seating and colourful tyre racks",
    vision: [ppt("vision-3d-01.jpg"), ppt("vision-3d-03.jpg")],
    collateral: [ppt("vision-3d-02.jpg")],
    execution: [ppt("event-02.jpg"), ppt("event-03.jpg"), ppt("event-04.jpg"), ppt("event-01.jpg"), ppt("event-05.jpg")],
    gallery: [],
    comparisons: [
      { vision: ppt("vision-3d-01.jpg"), execution: ppt("event-02.jpg"), caption: "Showroom floor" },
    ],
    featured: true,
    brush: "pink",
  },
  {
    slug: "built-by-her",
    title: "Built By Her: Startup Pitch Battle",
    shortTitle: "Built By Her",
    client: "Accelerate Prosperity",
    partners: ["The Asia Foundation"],
    category: "Corporate",
    city: "Karachi",
    venue: "D Lab, Aga Khan University",
    year: "2024",
    tagline: "Discover top women-led startups",
    summary:
      "A pitch battle celebrating women-led startups, held on 2 October 2024 at D Lab, Aga Khan University, Karachi, and continued with Built By Her 5.0. Founders pitched, networked and explored emerging-market insights in a bright, welcoming space.",
    whatWeDid: [
      "Event identity and promotional creatives",
      "Venue styling with Built By Her standees and stage branding",
      "Fireside chat and pitch session setup",
      "Award moments and winner photo-ops",
      "On-site coordination for guests, speakers and founders",
    ],
    cover: bbh("event-03.jpg"),
    coverAlt: "Fireside chat at Built By Her 5.0 with the event's colourful logo standee",
    collateral: [bbh("design-collateral-01.jpg"), bbh("design-collateral-02.jpg")],
    gallery: range("event", 1, 8).map(bbh),
    brush: "pink",
  },
  {
    slug: "akdn-mou-serena",
    title: "AKDN MOU Signing, Serena Hotel",
    shortTitle: "AKDN MOU Signing",
    client: "Accelerate Prosperity",
    partners: ["KfW", "European Union", "Government of Canada"],
    category: "Corporate",
    venue: "Serena Hotel",
    tagline: "Catalyzing Inclusive Growth",
    summary:
      "A formal MOU signing on expanding access to finance for small businesses and startups. We kept it polished and calm: a clean partner backdrop, a dignified signing table and a room set for conversation.",
    whatWeDid: [
      "Backdrop and step-and-repeat design with partner logos",
      "Signing table and podium setup",
      "Round-table seating plan and AV",
      "Guest flow and on-site coordination",
    ],
    cover: akdn("event-03.jpg"),
    coverAlt: "Officials signing an MOU at a flower-dressed table in front of a white partner backdrop",
    gallery: range("event", 1, 6).map(akdn),
  },
  {
    slug: "terichmir-expedition-2025",
    title: "KPCTA Terichmir Expedition Closing Ceremony 2025",
    shortTitle: "Terichmir Expedition 2025",
    client: "Khyber Pakhtunkhwa Culture & Tourism Authority",
    category: "Corporate",
    year: "2025",
    tagline: "75 years since the first footprint",
    summary:
      "A closing ceremony marking 75 years since the first ascent of Terichmir. We brought the mountain indoors with an icy-blue LED stage, a mountain-themed entrance tunnel and a real expedition tent.",
    whatWeDid: [
      "Blue LED stage and branded podium",
      "Mountain-themed entrance tunnel with red carpet",
      "Expedition tent installation and photo backdrop",
      "Ballroom setup, lighting and seating",
    ],
    cover: ter("event-05.jpg"),
    coverAlt: "Blue LED stage reading Terichmir Expedition 2025 in a hotel ballroom",
    execution: [ter("event-05.jpg"), ter("event-01.jpg"), ter("event-02.jpg")],
    gallery: [ter("event-06.jpg"), ter("event-03.jpg"), ter("event-04.jpg")],
    brush: "blue",
  },
  {
    slug: "bmun-2023",
    title: "Beaconhouse Model United Nations, BMUN ’23",
    shortTitle: "BMUN ’23",
    client: "Beaconhouse",
    category: "Corporate",
    year: "2023",
    summary:
      "A large open-air opening ceremony and committee sessions for Beaconhouse’s Model United Nations. We handled the stage, the seating for a big crowd under the evening sky and the rooms where delegates got to work.",
    whatWeDid: [
      "Open-air opening ceremony staging and lighting",
      "Large-scale audience seating",
      "Committee session room setup",
      "Floral stage styling and on-site coordination",
    ],
    cover: bmun("event-02.jpg"),
    coverAlt: "Hundreds of students seated outdoors at dusk for the BMUN opening ceremony",
    gallery: [bmun("event-01.jpg"), bmun("event-02.jpg"), bmun("event-03.jpg"), bmun("event-04.jpg")],
  },
  {
    slug: "islamabad-street-food-festival",
    title: "Islamabad Street Food & Music Festival",
    shortTitle: "Street Food Festival",
    category: "Commercial",
    city: "Islamabad",
    summary:
      "A festival concept built around four themed food streets, from Chinese and Indian to local favourites. We created the branding, planned every stall and drew the full venue layout.",
    whatWeDid: [
      "Festival concept and key visual",
      "Four themed food streets, including Chinese, Indian and Local",
      "Stall planning: 10×10 stalls plus 20×20 and 30×30 corporate stalls",
      "Full venue layout plan",
    ],
    cover: isb("design-collateral-05.jpg"),
    coverAlt: "Orange key visual reading Islamabad Street Food and Music Festival",
    collateral: [isb("design-collateral-05.jpg"), isb("design-collateral-01.jpg"), isb("design-collateral-02.jpg"), isb("design-collateral-06.jpg"), isb("design-collateral-03.jpg"), isb("design-collateral-04.jpg")],
    gallery: [],
    brush: "pink",
  },
  {
    slug: "weddings",
    title: "Weddings",
    shortTitle: "Weddings",
    category: "Weddings",
    summary:
      "Floral tunnels, crystal chandeliers and fairy-light canopies: weddings planned down to the last marigold. From mehndi stages bursting with colour to quiet floor-seated dinners under string lights, every celebration is designed around the couple.",
    whatWeDid: [
      "Floral tunnel walkways and stage design",
      "Crystal chandelier and fairy-light canopies",
      "Mehndi stages with marigold and colour",
      "Floor-seated dinners under string lights",
      "“Team Bride” props and personal touches",
      "Full planning, vendor coordination and on-the-day management",
    ],
    cover: wed("event-04.jpg"),
    coverAlt: "Wedding walkway lined with candles beneath hanging white florals and chandeliers",
    gallery: [wed("event-04.jpg"), wed("event-03.jpg"), wed("event-01.jpg"), wed("event-05.jpg"), wed("event-06.jpg"), wed("event-07.jpg"), wed("event-08.jpg"), wed("event-02.jpg")],
    links: [
      { label: "Watch wedding highlights", href: "https://me-qr.com/8UZSgrXc" },
      { label: "Wedding reel on Instagram", href: "https://www.instagram.com/reel/DRPWYFMjLFd/" },
      { label: "Wedding post on Instagram", href: "https://www.instagram.com/p/DI3y1TXof1q/" },
      { label: "Another wedding reel", href: "https://www.instagram.com/reel/DJV1bD7IXnA/" },
    ],
    featured: true,
    brush: "pink",
  },
  {
    slug: "merchandise",
    title: "Branded merchandise",
    shortTitle: "Merchandise",
    category: "Design & Merch",
    summary:
      "Branded goodies that people actually keep. We design and produce custom tote bags, bottles, mugs, notebooks, apparel and corporate gift kits that carry your event long after it ends.",
    whatWeDid: [
      "Custom tote bags and kraft gift bags",
      "Bottles, tumblers and mugs",
      "Notebooks and stationery",
      "Apparel and caps",
      "Curated corporate gift kits",
    ],
    cover: merch("event-01.jpg"),
    coverAlt: "Flat lay of a branded tote bag, bottle, notebook and cup",
    gallery: [merch("event-01.jpg"), merch("event-02.jpg"), merch("event-03.jpg"), merch("event-04.png")],
    brush: "purple",
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
export const featuredProjects = projects.filter((p) => p.featured);

export const categorySlug = (c: Category) =>
  c.toLowerCase().replace(/ & /g, "-").replace(/\s+/g, "-");
export const categoryFromSlug = (s: string | null | undefined) =>
  categories.find((c) => categorySlug(c) === s);

/** All images for a project, deduplicated, in display order. */
export const allProjectImages = (p: Project) =>
  Array.from(new Set([p.cover, ...(p.execution ?? []), ...(p.vision ?? []), ...(p.collateral ?? []), ...p.gallery]));
