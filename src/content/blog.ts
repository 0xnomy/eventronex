// Blog content: a flat array so posts can be added here without touching any page.
// Body is a small block format rendered by src/app/blog/[slug]/page.tsx.

export type BlogBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "ul"; items: string[] };

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  date: string; // ISO date
  readMins: number;
  category: string;
  cover: string;
  coverAlt: string;
  body: BlogBlock[];
};

const p = (text: string): BlogBlock => ({ type: "p", text });
const h2 = (text: string): BlogBlock => ({ type: "h2", text });
const ul = (items: string[]): BlogBlock => ({ type: "ul", items });

export const blogPosts: BlogPost[] = [
  {
    slug: "plan-corporate-conference-pakistan",
    title: "How to Plan a Corporate Conference in Lahore, Karachi or Islamabad",
    excerpt:
      "A step-by-step guide to planning a conference or summit that runs on time, looks the part and actually achieves what it set out to do.",
    date: "2026-09-02",
    readMins: 7,
    category: "Event Management",
    cover: "/images/projects/startup-summit-2025-gb/event-04.jpg",
    coverAlt: "Wide view of the finished Startup Summit stage with truss lights and LED backdrop",
    body: [
      p(
        "A good conference looks effortless from the audience's seats. Behind it sits months of venue scouting, vendor coordination and a run-of-show that's been rehearsed until it's boring. Here's how we plan one, from the first brief to the post-event report.",
      ),
      h2("1. Start with the objective, not the agenda"),
      p(
        "Before picking a venue or a stage design, we ask what the event needs to achieve: is it lead generation, a product launch, an internal announcement or brand visibility? Every later decision, from guest count to AV budget, traces back to that answer.",
      ),
      h2("2. Pick a city and venue that match the audience"),
      p(
        "We've run summits in Gilgit-Baltistan, Karachi and Islamabad, and the right venue changes with the city and the crowd. A founder-heavy audience wants a workshop-friendly layout; a government or diplomatic audience wants protocol seating and a formal stage. We shortlist two or three venues against capacity, parking, backup power and acoustics before a client ever visits one.",
      ),
      h2("3. Build the budget around the few things that matter most"),
      p(
        "Staging, AV and catering usually eat most of a conference budget. We rank what the audience will actually notice: a loud, clear mic and a clean LED backdrop matter more than an extra floral arrangement. Budget gets allocated there first, with the rest filling in around it.",
      ),
      h2("4. Lock logistics and vendors early"),
      ul([
        "Confirm speakers, moderators and their technical requirements at least four weeks out",
        "Walk the venue with the AV, staging and security vendors together, not separately",
        "Build a minute-by-minute run-of-show and share it with every vendor, not just the client",
        "Plan registration flow for the busiest 15 minutes, not the average",
      ]),
      h2("5. Run it with eyes everywhere"),
      p(
        "On the day, our team is on walkie-talkies at registration, backstage and the floor, so small problems get caught before a guest notices them. The client's job on the day is to be a guest at their own event.",
      ),
      h2("6. Close the loop afterwards"),
      p(
        "A conference isn't done when the lights go down. We send a wrap-up report covering what worked, what to change next time, and a tidy archive of photos and files, because the best conferences get better every year.",
      ),
    ],
  },
  {
    slug: "corporate-gift-ideas-that-get-used",
    title: "Branded Merchandise That Actually Gets Used: 7 Corporate Gift Ideas",
    excerpt:
      "Most branded merchandise ends up in a drawer. Here's how to pick gifts and giveaways people keep using, long after your event ends.",
    date: "2026-08-14",
    readMins: 5,
    category: "Merchandise",
    cover: "/images/projects/merchandise/event-04.png",
    coverAlt: "Corporate gift kit with hoodie, cap, socks, notebook and tote",
    body: [
      p(
        "A logo on a pen isn't a gift strategy. If merchandise is going to carry your brand after the event ends, it has to earn a place in someone's bag, desk or wardrobe. Here are seven formats that consistently do.",
      ),
      ul([
        "Welcome kits: a tote, bottle and notebook bundled for a first day or first session, so the branding lands when attention is highest",
        "Corporate gift boxes: a curated set (hoodie, cap, notebook, tote) for leadership and VIP clients, not a mass giveaway",
        "Everyday essentials: reusable cups and bottles outlast printed banners by years, not days",
        "Branded jars and favors: a small, personal takeaway that works for both summits and weddings",
        "Employee gifts: tied to a milestone or anniversary, these build the kind of goodwill a generic mug can't",
        "Event giveaways: designed for volume, these should be cheap to produce but still feel considered",
        "Personalized merchandise: a name tag, initial or role printed on an item turns it from a freebie into a keepsake",
      ]),
      h2("The real test"),
      p(
        "Before approving any item, we ask one question: would someone use this even if the logo weren't there? If the answer is yes, it's worth producing. If the only reason it exists is the logo, it's going in a drawer.",
      ),
      p(
        "We design and source all of this in-house, from a single welcome kit to thousands of event giveaways, matched to your brand and budget. See examples on our merchandise page, or message us with your quantity and deadline for a quote.",
      ),
    ],
  },
  {
    slug: "brand-activations-101",
    title: "Brand Activations 101: Turning Foot Traffic Into Fans",
    excerpt:
      "What makes an expo booth or activation actually work, with lessons from a 3-day MICHELIN activation at Expo Center Lahore.",
    date: "2026-07-22",
    readMins: 6,
    category: "Brand Activations",
    cover: "/images/projects/michelin-expo-lahore/event-02.jpg",
    coverAlt: "Blue ‘Spin to Win’ prize wheel beside stacked MICHELIN tyres",
    body: [
      p(
        "An expo floor is loud competition for attention. A brand activation only works if it gives people a reason to stop walking, and a reason to remember the brand after they do. We learned this clearly while building the MICHELIN booth at Expo Center Lahore.",
      ),
      h2("Give people something to do, not just something to look at"),
      p(
        "Our ‘Spin & Win’ wheel next to the tyre displays wasn't decoration: it was the reason people stopped at the booth in the first place. An interactive moment, even a small one, outperforms a beautiful backdrop every time.",
      ),
      h2("Design for the walk-by, not just the close-up"),
      p(
        "Most visitors see a booth from six feet away while walking past. Floor graphics, tall signage and bold colour blocks need to communicate the offer before anyone reads a single word of copy.",
      ),
      h2("Make the prize worth the interaction"),
      p(
        "A spin that leads nowhere trains people to ignore the next activation. We design the reward structure so almost everyone wins something, even if it's small, because that's what turns a one-time visitor into someone who tells a friend to come try it too.",
      ),
      h2("Brief your floor staff like performers"),
      p(
        "The booth design gets people to stop. The staff get them to stay. We brief activation staff on the pitch, the prize rules and the brand's key message, so every interaction, not just the big ones, reinforces the same story.",
      ),
      p(
        "Done well, an activation turns a few square meters of expo floor into the most talked-about stall in the hall. That's the brief we work to on every brand activation we build.",
      ),
    ],
  },
  {
    slug: "eleven-steps-flawless-event-production",
    title: "The 11 Steps We Follow for Flawless Event Production",
    excerpt:
      "From the first consultation to the final archive, this is the process behind every EventroneX production, big or small.",
    date: "2026-06-30",
    readMins: 6,
    category: "Process",
    cover: "/images/projects/weddings/event-04.jpg",
    coverAlt: "Candle-lined wedding aisle under hanging white flowers and chandeliers",
    body: [
      p(
        "Every event we run, from a wedding to a multi-day summit, follows the same eleven steps. The scale changes; the sequence doesn't. Here's the full process.",
      ),
      ul([
        "Initial consultation: chai, questions and your wildest ideas, listened to first",
        "Event conceptualization: out come the sketchbooks for themes, moods and first doodles",
        "Planning and budgeting: big dreams and honest numbers, made to fit together",
        "Venue selection and sourcing: scouting, comparing and shortlisting spaces that suit the story",
        "Logistics and vendor management: trusted vendors and tight timelines, kept in sync by one team",
        "Event execution: the doodles become stages, lights and flowers",
        "On-site coordination: walkie-talkies on, eyes everywhere, so clients can enjoy their own event",
        "Post-event evaluation: an honest review of what sparkled and what to sharpen",
        "Wrap-up and reporting: vendors settled, venues cleared, a neat report delivered",
        "Follow-up and client satisfaction: a check-in, because the relationship doesn't end at the encore",
        "Event archive: photos, files and memories, filed away for next time and the throwbacks",
      ]),
      h2("Why the order matters"),
      p(
        "Skipping steps is how events run over budget or over time. Budgeting before venue selection, for instance, means we walk into a venue negotiation already knowing what we can and can't spend, instead of falling in love with a space we can't afford.",
      ),
      p(
        "Want to see this process applied to your event? Get in touch on WhatsApp and we'll walk you through it for your date, city and budget.",
      ),
    ],
  },
];

export const getBlogPost = (slug: string) => blogPosts.find((b) => b.slug === slug);

export const sortedBlogPosts = [...blogPosts].sort(
  (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
);
