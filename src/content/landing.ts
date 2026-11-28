// SEO landing pages: one per city and one per high-intent event type.
// Each page has unique copy, local office details, matching projects and FAQs
// (rendered with FAQPage schema). Rendered by src/app/[landing]/page.tsx.

export type Faq = { q: string; a: string };

export type Landing = {
  slug: string;
  kind: "city" | "service";
  /** <title> (the layout appends " | EventroneX"). */
  title: string;
  description: string;
  kicker: string;
  /** Visible H1. Supports *accent* words. */
  h1: string;
  intro: string;
  /** Office city key from site.offices, for city pages. */
  office?: "Karachi" | "Lahore" | "Rawalpindi";
  sections: { heading: string; body: string; points?: string[] }[];
  /** Project slugs to show as proof. */
  projects: string[];
  faqs: Faq[];
  /** Pre-filled WhatsApp message. */
  whatsapp: string;
  /** Short label used in footer / cross-links. */
  linkLabel: string;
};

export const landings: Landing[] = [
  /* ------------------------------------------------------------ Cities */
  {
    slug: "event-management-company-islamabad",
    kind: "city",
    title: "Event Management Company in Islamabad & Rawalpindi",
    description:
      "EventroneX is an event management company in Islamabad and Rawalpindi: corporate events, conferences, birthdays, brand activations, exhibition booths and event marketing. Get a quote on WhatsApp.",
    kicker: "Islamabad · Rawalpindi",
    h1: "Event management company in *Islamabad*",
    intro:
      "Whether it's a corporate launch in Blue Area or a birthday at a farmhouse, EventroneX plans, designs and runs events across Islamabad and Rawalpindi. Our team works out of Satellite Town, Rawalpindi, so we know the twin cities' venues, vendors, permits and traffic, and we're on site in minutes, not hours.",
    office: "Rawalpindi",
    sections: [
      {
        heading: "Event planners for the twin cities",
        body:
          "Islamabad runs on summits, signings, embassy receptions and festivals, and Rawalpindi on family celebrations that go big. We handle both with the same in-house team: concept, 3D design, fabrication, vendors, on-site coordination and the marketing that fills the room.",
        points: [
          "Corporate events, conferences and MoU signings",
          "Birthday parties and private celebrations",
          "Festivals, community events and public activations",
          "Exhibition stalls and brand activations",
          "Event branding, printing and customized merchandise",
          "Social media campaigns before, during and after the event",
        ],
      },
      {
        heading: "Why clients in Islamabad choose EventroneX",
        body:
          "One team from first call to final report means fewer hand-offs and fewer surprises. You see your event in 3D before anything is built, you get honest budgets, and you get a dedicated coordinator on the day so you can actually enjoy it.",
      },
    ],
    projects: ["islamabad-street-food-festival", "akdn-mou-serena", "startup-summit-2025-gb", "bmun-2023"],
    faqs: [
      {
        q: "Which areas of Islamabad and Rawalpindi do you cover?",
        a: "All of them: every sector of Islamabad, Bahria Town, DHA, Gulberg Greens, Saddar, Satellite Town and the farmhouses around the twin cities. Our office is at Mona Shopping Center, Satellite Town, Rawalpindi.",
      },
      {
        q: "How far in advance should I book an event planner in Islamabad?",
        a: "For corporate events and conferences, four to eight weeks is ideal. Birthdays and smaller private events can often be arranged in one to two weeks. Message us on WhatsApp with your date and we'll tell you straight away what's possible.",
      },
      {
        q: "Do you arrange venues in Islamabad?",
        a: "Yes. We shortlist hotels, halls, marquees, farmhouses and outdoor spaces that suit your guest count and budget, then handle the booking, layout and logistics.",
      },
      {
        q: "How much does event management cost in Islamabad?",
        a: "It depends on guest count, venue, production and how much of the work you hand over. Tell us your event type, date and guest count on WhatsApp and we'll send a clear, itemised quote.",
      },
      {
        q: "Can you also handle branding, printing and marketing for the event?",
        a: "Yes. Event branding, stage backdrops, standees, printed collateral, customized merchandise and social media campaigns are all done in-house.",
      },
    ],
    whatsapp: "Hi EventroneX! I'd like a quote for an event in Islamabad / Rawalpindi.",
    linkLabel: "Event management in Islamabad",
  },
  {
    slug: "event-management-company-lahore",
    kind: "city",
    title: "Event Management Company in Lahore",
    description:
      "Event management company in Lahore for corporate events, exhibitions at Expo Center, brand activations, birthdays and product launches. Booth design, production and event marketing in-house. Get a quote on WhatsApp.",
    kicker: "Lahore",
    h1: "Event management company in *Lahore*",
    intro:
      "Lahore loves a big show, and so do we. EventroneX designs and runs corporate events, exhibitions, brand activations, launches and celebrations across Lahore, from DHA and Gulberg to Expo Center Lahore. Our Lahore team is based in DHA Phase 2.",
    office: "Lahore",
    sections: [
      {
        heading: "Exhibitions and booths at Expo Center Lahore",
        body:
          "We've designed, built and marketed booths at Expo Center Lahore, including the Leao Tire stand at PakWheels Auto Show 2026 and the MICHELIN booth for Pak Punjab Tyres. Every booth starts as a 3D render you can approve before fabrication begins.",
        points: [
          "Exhibition booth design, 3D visualization and fabrication",
          "Brand activations, games and giveaways that pull a crowd",
          "On-site reels and social content during the show",
        ],
      },
      {
        heading: "Every kind of event in Lahore",
        body:
          "Corporate dinners, conferences, dealer meets, product launches, store openings, birthdays and private celebrations: one in-house team handles the concept, décor, vendors, logistics and coordination on the day.",
        points: [
          "Corporate events and conferences",
          "Product launches and store openings",
          "Birthday parties and private celebrations",
          "Event branding and customized merchandise",
        ],
      },
    ],
    projects: ["pakwheels-auto-show-2026-leao-tire", "michelin-expo-lahore", "pak-punjab-tyres-store", "weddings"],
    faqs: [
      {
        q: "Do you design and build exhibition stalls at Expo Center Lahore?",
        a: "Yes. We handle the full booth: 3D design, fabrication, branding, setup, activation and dismantling, plus marketing content during the show. See our PakWheels Auto Show 2026 and MICHELIN projects.",
      },
      {
        q: "Which areas of Lahore do you work in?",
        a: "All of Lahore, including DHA, Gulberg, Johar Town, Model Town, Bahria Town and the city's hotels, marquees and convention centres. Our office is in U-Block, DHA Phase 2.",
      },
      {
        q: "Can you plan a birthday party in Lahore?",
        a: "Yes. We plan themed birthdays for kids and adults: concept, décor, venue, entertainment, invitations and party favours, coordinated on the day by our team.",
      },
      {
        q: "How do I get a quote for an event in Lahore?",
        a: "Tap the WhatsApp button and send your event type, date, area and guest count. Our team replies with questions and a quote.",
      },
    ],
    whatsapp: "Hi EventroneX! I'd like a quote for an event in Lahore.",
    linkLabel: "Event management in Lahore",
  },
  {
    slug: "event-management-company-karachi",
    kind: "city",
    title: "Event Management Company in Karachi",
    description:
      "Karachi event management company for corporate events, conferences, startup summits, brand activations, birthdays and event marketing. Office in DHA, Karachi. Get a quote on WhatsApp.",
    kicker: "Karachi",
    h1: "Event management company in *Karachi*",
    intro:
      "Pakistan's biggest city deserves events that keep up. EventroneX plans and produces conferences, summits, corporate events, activations and celebrations across Karachi, with an office at Bukhari Commercial, DHA.",
    office: "Karachi",
    sections: [
      {
        heading: "Conferences and corporate events in Karachi",
        body:
          "We've produced Startup Summit 2024 in Karachi and the Built By Her programme at D Lab, Aga Khan University: stages, LED backdrops, speaker cards, registrations and the social campaign around them.",
        points: [
          "Conferences, summits and panel sessions",
          "Corporate events, dinners and award nights",
          "Workshops and training programmes",
          "Speaker cards, event creatives and social media coverage",
        ],
      },
      {
        heading: "Activations, launches and celebrations",
        body:
          "Mall activations, product launches, brand pop-ups, birthdays and private parties: designed in-house, built by vendors we trust and coordinated by our own team on the day.",
        points: ["Brand activations and experiential marketing", "Birthday parties and private events", "Customized merchandise and corporate gifts"],
      },
    ],
    projects: ["startup-summit-2024-karachi", "built-by-her", "startup-summit-2025-gb", "merchandise"],
    faqs: [
      {
        q: "Where is your Karachi office?",
        a: "Apartment 8, Building 36C, Bukhari Commercial, DHA, Karachi 75600.",
      },
      {
        q: "Do you organize conferences and summits in Karachi?",
        a: "Yes. We handle venue, stage and LED production, branding, registrations, speaker management, on-site coordination and post-event reporting.",
      },
      {
        q: "Do you plan birthday parties in Karachi?",
        a: "Yes, for kids and adults: themes, décor, venue, entertainment, invitations and party favours, managed end to end.",
      },
      {
        q: "How quickly can you quote for a Karachi event?",
        a: "Send your event type, date, area and guest count on WhatsApp and our team will come back to you with questions and a quote.",
      },
    ],
    whatsapp: "Hi EventroneX! I'd like a quote for an event in Karachi.",
    linkLabel: "Event management in Karachi",
  },

  /* ---------------------------------------------------------- Services */
  {
    slug: "birthday-event-management",
    kind: "service",
    title: "Birthday Event Management & Party Planners in Islamabad, Lahore & Karachi",
    description:
      "Birthday party planners for kids and adults in Islamabad, Rawalpindi, Lahore and Karachi: themes, décor, venues, entertainment, invitations and party favours. Get a birthday quote on WhatsApp.",
    kicker: "Birthday event management",
    h1: "Birthday event management, *done properly*",
    intro:
      "First birthdays, sweet sixteens, surprise 40ths and milestone 60ths: EventroneX plans birthday parties that look incredible and run without you lifting a finger. We work in Islamabad, Rawalpindi, Lahore and Karachi.",
    sections: [
      {
        heading: "What our birthday planners handle",
        body:
          "Tell us the guest of honour, the guest count and the vibe. We design the theme, show you the setup before it's built, book the venue and vendors, and run the day so you can be in the photos instead of behind them.",
        points: [
          "Theme concepts and décor: balloons, backdrops, stage and table styling",
          "Venue sourcing: homes, farmhouses, hotels, halls and outdoor spaces",
          "Entertainment coordination for kids and adults",
          "Photography and videography coordination",
          "Custom invitations, banners and printed collateral",
          "Personalized party favours and return gifts",
          "On-site coordination from setup to clean-up",
        ],
      },
      {
        heading: "Kids' birthdays, surprise parties and milestones",
        body:
          "Cartoon and character themes for little ones, grown-up dinners for milestone years, and surprise parties planned in secret. Every party gets its own concept, not a template.",
      },
    ],
    projects: ["weddings", "merchandise", "islamabad-street-food-festival"],
    faqs: [
      {
        q: "Do you plan birthday parties for kids?",
        a: "Yes. Kids' birthdays are a favourite: themed décor, games and entertainment, party favours and a team that keeps everything on schedule.",
      },
      {
        q: "Which cities do you plan birthdays in?",
        a: "Islamabad, Rawalpindi, Lahore and Karachi, and other cities on request.",
      },
      {
        q: "Can you organize a surprise birthday party?",
        a: "Absolutely. We coordinate with you privately on WhatsApp and handle venue, décor and guests so the surprise holds.",
      },
      {
        q: "How much does a birthday party planner cost?",
        a: "It depends on guest count, venue and décor. Send us the date, city, guest count and theme on WhatsApp for a quote.",
      },
      {
        q: "Can you provide customized return gifts?",
        a: "Yes. We design and produce personalized party favours and gift boxes in-house.",
      },
    ],
    whatsapp: "Hi EventroneX! I'd like a quote for a birthday party.",
    linkLabel: "Birthday event management",
  },
  {
    slug: "corporate-event-management",
    kind: "service",
    title: "Corporate Event Management in Islamabad, Lahore & Karachi",
    description:
      "Corporate event management company for conferences, summits, product launches, award nights, MoU signings and team events in Islamabad, Lahore and Karachi. Get a quote on WhatsApp.",
    kicker: "Corporate event management",
    h1: "Corporate events that *run on time*",
    intro:
      "Conferences, summits, product launches, signings, dinners and award nights for companies, universities, NGOs and government programmes. EventroneX plans, designs, produces and promotes them in-house, across Islamabad, Lahore and Karachi.",
    sections: [
      {
        heading: "From brief to final report",
        body:
          "Our eleven-step process covers consultation, concept, budget, venue, vendors, execution, on-site coordination, evaluation, reporting, follow-up and archive, so every stakeholder knows what happens next.",
        points: [
          "Conferences, summits and panel discussions",
          "Product launches and dealer meets",
          "MoU signings, ceremonies and award nights",
          "Workshops, trainings and team events",
          "Stage, LED and sound production",
          "Registrations, speaker cards and event creatives",
          "Branded corporate gifts and welcome kits",
        ],
      },
    ],
    projects: ["startup-summit-2025-gb", "startup-summit-2024-karachi", "akdn-mou-serena", "built-by-her"],
    faqs: [
      {
        q: "Which organizations have you worked with?",
        a: "Clients include MICHELIN, United Nations, Jazz, Beaconhouse, COMSATS University Islamabad, Accelerate Prosperity, Aga Khan Agency for Habitat and AKRSP, among others.",
      },
      {
        q: "Do you handle event marketing as well?",
        a: "Yes. Digital campaigns, social media, content creation and event creatives are done in-house alongside the event itself.",
      },
      {
        q: "Can you manage events outside major cities?",
        a: "Yes. We've produced events as far as Gilgit-Baltistan, as well as across Islamabad, Lahore and Karachi.",
      },
    ],
    whatsapp: "Hi EventroneX! I'd like a quote for a corporate event.",
    linkLabel: "Corporate event management",
  },
  {
    slug: "exhibition-stall-design-brand-activation",
    kind: "service",
    title: "Exhibition Stall Design & Brand Activation Agency in Pakistan",
    description:
      "Exhibition stall and booth design, fabrication and brand activations at Expo Center Lahore, Karachi Expo and events nationwide. 3D design first, then built to match. Get a quote on WhatsApp.",
    kicker: "Exhibition stalls & activations",
    h1: "Exhibition stalls that *pull a crowd*",
    intro:
      "We design exhibition booths in 3D, build them to match, then bring them to life with activations and on-site content. Recent work includes the Leao Tire booth at PakWheels Auto Show 2026 and the MICHELIN booth at Expo Center Lahore.",
    sections: [
      {
        heading: "Booth design, build and activation",
        body:
          "You approve a walk-around 3D render before fabrication starts. On show days our team runs games, giveaways and content so your stand stays busy and your brand stays online.",
        points: [
          "3D booth design and visualization",
          "Fabrication, printing, lighting and setup",
          "Spin-the-wheel games, giveaways and interactive walls",
          "Brand ambassadors and hosts",
          "Reels and social content during the show",
          "Dismantling and post-show reporting",
        ],
      },
    ],
    projects: ["pakwheels-auto-show-2026-leao-tire", "michelin-expo-lahore", "pak-punjab-tyres-store", "islamabad-street-food-festival"],
    faqs: [
      {
        q: "How long does it take to design and build an exhibition booth?",
        a: "It depends on the booth's size and finishes. Share your show date on WhatsApp early and we'll plan design, approvals and fabrication around it.",
      },
      {
        q: "Do you show the booth design before building it?",
        a: "Yes. Every booth starts as a 3D render you can review and change before fabrication.",
      },
      {
        q: "Can you run marketing during the exhibition?",
        a: "Yes. We create on-site reels and social content during the show, as we did for Leao Tire at PakWheels Auto Show 2026.",
      },
    ],
    whatsapp: "Hi EventroneX! I'd like a quote for an exhibition stall / brand activation.",
    linkLabel: "Exhibition stalls & activations",
  },
];

/** Home page FAQ: the questions people actually search for. */
export const homeFaqs: Faq[] = [
  {
    q: "Who is the best event management company in Islamabad?",
    a: "EventroneX plans, designs and runs corporate events, conferences, birthdays, exhibitions and brand activations across Islamabad and Rawalpindi, with clients including MICHELIN, United Nations, Jazz and COMSATS University Islamabad. Look at our work, then message us on WhatsApp for a quote.",
  },
  {
    q: "Which cities does EventroneX work in?",
    a: "We have offices in Islamabad/Rawalpindi (Satellite Town), Lahore (DHA Phase 2) and Karachi (DHA), and we run events nationwide, including Gilgit-Baltistan.",
  },
  {
    q: "Do you organize birthday parties?",
    a: "Yes. We plan birthday parties for kids and adults in Islamabad, Rawalpindi, Lahore and Karachi: theme, décor, venue, entertainment, invitations and party favours.",
  },
  {
    q: "What types of events do you manage?",
    a: "Corporate events, conferences and summits, product launches, MoU signings, exhibitions and booths, brand activations, festivals, birthdays and private celebrations, plus the event branding, marketing and merchandise around them.",
  },
  {
    q: "How do I get a quote?",
    a: "Message us on WhatsApp with your event type, date, city and guest count. Our events team replies directly with questions and the best quote in the market.",
  },
];

export const getLanding = (slug: string) => landings.find((l) => l.slug === slug);
