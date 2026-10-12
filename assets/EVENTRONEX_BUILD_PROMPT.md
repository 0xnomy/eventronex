# Build the EventroneX portfolio website (Next.js)

You are building a production-ready portfolio website for **EventroneX** ("Planning Experiences"), an event-management, production and digital-marketing agency in Pakistan. Everything you need about the brand, content and projects is in this prompt. All images are in the attached `assets/` folder (structure below). Copy it to `public/images/` and use those exact paths.

Read the whole prompt before writing code. Then scaffold, build section by section, and run `npm run build` at the end to confirm there are zero errors.

---

## 1. Tech stack and hosting constraints (important)

- **Next.js (latest stable, App Router) + TypeScript + Tailwind CSS.** Use `next/font/google` for fonts and `next/image` for every image.
- Animation: `motion` (Framer Motion). Lightbox: `yet-another-react-lightbox`. Carousels (if needed): `embla-carousel-react`. Nothing else heavy.
- **The site is deployed to Vercel first, then moved to Hostinger's Node.js hosting.** It must therefore be fully portable:
  - It has to run with plain `npm run build && npm run start` on any Node 20+ server. Add `.nvmrc` with `20`, and `"engines": { "node": ">=20" }` in package.json.
  - **No Vercel-only features**: no `@vercel/kv`, `@vercel/postgres`, Edge Config, `@vercel/analytics` required for core function, no `runtime = 'edge'`, no reliance on Vercel ISR or image CDN behaviour.
  - Statically generate every page (`generateStaticParams` for case studies). There's no database. All content lives in typed data files in `src/content/`.
  - Add `sharp` as a dependency so `next/image` optimisation works on a normal Node server.
  - Contact form: a Route Handler (`app/api/contact/route.ts`) that sends email with **nodemailer over SMTP**, configured only through env vars (`SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `CONTACT_TO`). This works with Hostinger email and any other SMTP. Add validation with `zod`, a honeypot field and simple rate limiting (in-memory). Ship a `.env.example`.
  - Include a short `DEPLOYMENT.md` covering (a) Vercel: import repo and set env vars, (b) Hostinger Node.js app: build command `npm run build`, start command `npm run start`, Node 20, set the same env vars, point the domain.
- Folder layout: `src/app`, `src/components`, `src/content` (data), `src/lib`, `public/images`.

---

## 2. The brand: what EventroneX looks and sounds like

### Personality
Playful, warm, hand-made, colourful, detail-obsessed. The company profile's tagline is **"Planning starts with doodling"**: their identity is a sketchbook that turns into a big, colourful production. The site should feel like **a designer's doodle notebook that comes alive into vivid, full-colour events**. Their sign-off is "Warm regards and toodles!" so the tone is friendly, a bit cheeky and confident, never corporate-stiff.

### Logo
`/images/brand/logo-eventronex.png` (transparent PNG). It's a multicolour 6-loop knot or flower mark (purple, orange, coral red, amber, blue) with an "X" in the centre, wordmark **EventroneX** (capital E and X), and the sub-line **"Planning Experiences"**. Always write the name as **EventroneX**. Also recreate the mark as a clean inline SVG component if you can do it faithfully. Otherwise use the PNG.

### Colour tokens (sampled from the profile; define them as CSS variables plus Tailwind theme)
| Token | Hex | Use |
|---|---|---|
| `--ink` | `#1E1E1E` | Text, doodle strokes, dark icon circles |
| `--paper` | `#FAFAF7` | Notebook-paper background |
| `--paper-line` | `#D9EEF0` | Faint ruled lines on notebook sections |
| `--highlight` | `#FFED00` | **Signature highlighter yellow**, used behind key words and labels |
| `--brush-purple` | `#A24AE9` | **Signature brush-stroke label colour** for project names |
| `--orchid` | `#D782C8` | Secondary brush label |
| `--sky` | `#2B84BB` | Secondary brush label, links |
| `--logo-purple` | `#914192` | Logo and accents |
| `--logo-orange` | `#F29230` | Logo and accents |
| `--logo-coral` | `#E85752` | Logo and accents |
| `--logo-amber` | `#FFC63C` | Logo and accents |
| `--logo-blue` | `#0366A2` | Logo and accents |
| Gradient stops | `#BF0021 → #F16834 → #FFE9A8 → #F1FBD6 → #8FB8E8 → #364BA6`, with `#942862` magenta | The **low-poly rainbow gradient** used on cover, about, team and contact pages |

### Typography (the exact fonts used in the profile, all on Google Fonts)
- **Shadows Into Light Two**: the handwritten "doodle" font. Use it for big section titles ("Our Team", "What we do best?", "Why Choose Us?", "Weddings", "Clients", "Contact Us"), project labels and hand-written annotations. Large and airy, never for body copy.
- **Poppins ExtraBold (800)**: small punchy labels inside the yellow highlighter boxes (for example "Company NTN", "Mailing Address", "Digital Marketing"), stats and buttons.
- **Public Sans (400/500/700)**: all body text, nav and form fields.

### Signature visual devices (reuse these everywhere; they ARE the brand)
1. **Two backgrounds that alternate.**
   - *Notebook paper*: off-white with faint horizontal ruled lines (and optional spiral-binding dots on the left edge on large screens). Build it in CSS with `repeating-linear-gradient`; don't use the JPG. Use it for section-divider "chapter" pages: Weddings, Commercial Events, Corporate Events, Clients.
   - *Low-poly rainbow*: a faceted triangle gradient (red/orange top-left → cream/yellow centre → blue/magenta bottom-right). **Generate it procedurally** as an SVG (Delaunay-style triangles with colours sampled from the gradient) so it's crisp and light, with a very slow subtle shimmer animation. `/images/brand/bg-lowpoly-gradient.jpg` is the reference or fallback. Use it on the hero, About, Team, Process and Contact sections. Keep it soft (it reads pastel in the profile), not saturated.
2. **Yellow highlighter labels.** A flat `#FFED00` rectangle behind short Poppins ExtraBold text, slightly rotated (−2° to 3°) for "sticker" labels like **Vision**, **Execution**, **Layout Vision**, **Designs Collateral**. Make it a `<Highlight>` component.
3. **Purple brush-stroke name tags.** Irregular painted blobs (`#A24AE9`, sometimes `#D782C8` or `#2B84BB`) with little spray marks at the ends, carrying white handwritten text. These label projects ("Startup Summit 2024", "MICHELIN Event Expo Center Lahore"). Recreate them as an SVG `<BrushTag color>` component. PNG references: `/images/brand/purple-brush-label.png`, `pink-brush-label.png`, `blue-brush-label.png`.
4. **Hand-drawn doodles.** Black line doodles scattered around headings: squiggly underlines, arrows, paper triangles, clouds, sun, heart balloon, wedding bells, tickets, VIP pass, stars-and-people, flower stem, pink "burst" lines. PNGs are in `/images/brand/doodle-*.png`. Where practical, redraw the simple ones (underline, arrow, burst, triangles) as inline SVG paths and **animate them drawing in** (stroke-dashoffset) on scroll. This is the hero interaction of the whole site.
5. **Circular team portraits** with a thin coloured ring, connected by a horizontal line like a timeline, with names in yellow highlighter boxes.
6. **Dark circular icons** (charcoal circle with white line icon) for "Why choose us": `/images/brand/icon-cost-effective.png`, `icon-original-quality.png`, `icon-flexibility.png`.
7. **Polaroid or collage photo grids** with slight rotations and white borders for galleries.

### Motion principles
Doodles draw themselves in; highlighter boxes "swipe" in from left to right; brush tags pop in with a slight overshoot; photos tilt gently on hover. Respect `prefers-reduced-motion` (show everything static).

---

## 3. Company content (use verbatim where quoted; fix typos as noted)

**About:**
"We at EventroneX are event creators with a passion for perfection, attention to detail and willingness to go an extra mile to create personalized experiences for our clients. We operate in three big cities, Islamabad, Lahore and Karachi, and provide services nationwide. Our innovative approach and meticulous planning ensure every detail is perfect, leaving you with unforgettable moments to cherish."

**What we do best (3 service pillars):**
1. **Digital Marketing**: Content development and production, SEO, design, marketing strategy, social media marketing, influencer marketing and PR management.
2. **Event Management**: Event concept and design, venue selection, vendor coordination, budget management, event planning and logistics, event production, on-site coordination, themed event designs, corporate event planning, wedding planning.
3. **Production**: Audio, light and video production, staging and set design, rigging and trussing, talent and speaker management, health and safety compliance, event coverage.

**Event categories:** Weddings · Commercial Events · Corporate Events. Add **Spatial & Retail Design** (booths, store remodels) and **Design & Merchandise** as portfolio filters too, because the work clearly covers them.

**Why choose us:**
- **Cost-effectiveness**: "We make your dreams affordable, where creativity meets your budget."
- **Originality & Quality**: "Your event, your style, our innovation. We're the originality experts. And when it comes to quality, exceptional isn't optional."
- **Flexibility**: "Change of plans? No problem! We'll do what it takes to adapt to the new plan."

**Our workflow (11 steps; show as a playful zig-zag connected-dots path like the profile, yellow dots on a yellow line):**
01 Initial Consultation → 02 Event Conceptualization → 03 Planning and Budgeting → 04 Venue Selection and Sourcing → 05 Logistics and Vendor Management → 06 Event Execution → 07 On-Site Coordination → 08 Post-Event Evaluation → 09 Wrap-Up and Reporting → 10 Follow-Up and Client Satisfaction → 11 Event Archive.
Write one short line of supporting copy for each step in the brand voice.

**Team. "Rest assured, you're in good hands."**
| Name | Role | Photo |
|---|---|---|
| Akmal Naveed | CEO | `/images/team/akmal-naveed-ceo.jpg` |
| Neha Raja | Event Lead | `/images/team/neha-raja.jpg` |
| Sonehra Fazal | Content Writer | `/images/team/sonehra-fazal.jpg` |
| Waqar Ahmed Paracha | Production Head | `/images/team/waqar-ahmed-paracha.png` |
| Momina Qadir | Graphic Designer | `/images/team/momina-qadir.jpg` |
| Saleema Jangjua | Content Lead | `/images/team/saleema-jangjua.png` |
| Sahibzada Asim | Operations Lead | `/images/team/sahibzada-asim.jpg` |
| Hashim Ali | Event Manager | `/images/team/hashim-ali.jpg` |
| Saqib Choudry | Event Architect | `/images/team/saqib-choudry.jpg` |
| Nadia Islam | Finance Manager | `/images/team/nadia-islam.jpg` |
| Ajmal Naveed | Event Manager | `/images/team/ajmal-naveed.jpg` |

Crop all team photos to circles (`object-fit: cover`, face-centred). The CEO is featured larger.

**Clients ("Organizations that placed their trust in us…")**, with logos in `/images/clients/`:
Michelin (`michelin.png`), United Nations (`united-nations.png`), Jazz (`jazz.png`), Beaconhouse (`beaconhouse.png`), COMSATS University Islamabad (`comsats.jpg`), Maarif Schools (`maarif-schools.png`), Accelerate Prosperity (`accelerate-prosperity.png`), Aga Khan Agency for Habitat Pakistan (`akah-pakistan.png`), AKRSP (`akrsp.png`), Shifa College of Medical Technology (`shifa-college.png`), Pak Punjab Tyres (`pak-punjab-tyres.png`), Khyber Pakhtunkhwa Culture & Tourism Authority (`kp-culture-tourism.png`), Blue World City (`blue-world-city.png`), Eat Food (`eat-food.png`).
Show them as an infinite, slow logo marquee on the home page (greyscale, colour on hover), and as a full grid on About.

**Contact:**
- Karachi: Apartment 8, Building 36C, Bukhari Commercial, DHA, Karachi 75600
- Lahore: House 219, Street 4, U-Block, DHA Phase 2, Lahore
- Rawalpindi/Islamabad: Office 1-C, Mona Shopping Center, Satellite Town, Rawalpindi
- Phone / WhatsApp: +92 348 5139418 · +92 317 7971318
- Email: eventronex@gmail.com
- YouTube: https://www.youtube.com/@eventronex
- Instagram: link placeholder `https://www.instagram.com/eventronex` (keep it in one config file so it's easy to change)
- Company NTN: 6523367-5 (small, in the footer)

Put all of these in `src/content/site.ts` so they can be edited in one place.

---

## 4. Portfolio projects (the heart of the site)

Model each project in `src/content/projects.ts` with this type:
```ts
type Project = {
  slug: string; title: string; client?: string; partners?: string[];
  category: 'Weddings' | 'Corporate' | 'Commercial' | 'Spatial & Retail' | 'Design & Merch';
  city?: string; venue?: string; year?: string;
  summary: string;            // 1–2 sentences
  whatWeDid: string[];        // scope bullets
  cover: string;              // image path
  vision?: string[];          // 3D renders / concepts
  execution?: string[];       // real photos of the result
  collateral?: string[];      // printed / digital designs
  gallery: string[];          // remaining photos
  links?: { label: string; href: string }[];
  featured?: boolean;
};
```
**The "Vision → Execution" story is EventroneX's strongest selling point.** The profile repeatedly shows a 3D render labelled "Vision" next to the real build labelled "Execution". Build a **before/after drag-compare slider** component (`<VisionExecution vision="" execution="" />`) and use it on any project that has both.

Fill in these 11 projects (write polished copy from the facts given; **do not invent numbers, attendance figures, budgets or quotes**):

1. **Startup Summit 2025, Gilgit-Baltistan** (`startup-summit-2025-gb`): Corporate, featured. By Accelerate Prosperity with the Government of Canada and KfW. "Celebrating the Power of Ideas." Scope: 3D layout and stage design ("Layout Vision"), full design collateral (speaker cards, Startup Pitch Battle, Innovation Showcase, workshop posters, "Registrations closed"), stage, exhibition stalls and tents, execution at the hotel venue, panel sessions and workshops, branded goodies (jars and kraft gift bags).
   Images: vision → `layout-3d-01..05.jpg`; collateral → `design-collateral-01..12.jpg`; execution → `event-01..21.jpg`; goodies → `goodies-01..02.jpg` (all in `/images/projects/startup-summit-2025-gb/`). Cover: `event-01.jpg`.
2. **Startup Summit 2024, Karachi** (`startup-summit-2024-karachi`): Corporate, featured. By Accelerate Prosperity × Sarmayacar. Sessions shown include "Riding the Green Wave: Seizing Opportunities in Climate Finance", "Leadership Essentials" and a "Startup Pitch Battle"; an exhibition and startup showcase area; LED stage. Images: `/images/projects/startup-summit-2024-karachi/` (`design-collateral-01.jpg` is the speaker-card collage; `event-01..11.jpg`). Cover: `event-02.jpg`.
3. **MICHELIN booth for Pak Punjab Tyres, Expo Center Lahore** (`michelin-expo-lahore`): Commercial or brand activation, featured. 3D booth design → built booth with tyre displays, interactive "Spin & Win" wheel, "Insert USB to play" media wall, Michelin Man standees. Vision: `vision-3d-01.jpg`, `vision-3d-02.png`. Execution: `event-01..05.jpg`. **Use the Vision/Execution slider here.** (The profile misspells "MITCHELIN"; always write **MICHELIN**.)
4. **Pak Punjab Tyres: store revamp and remodelling** (`pak-punjab-tyres-store`): Spatial & Retail, featured. Brand identity refresh ("Protecting Your Journey", est. 1948; charcoal grey and golden yellow; Plus Jakarta and Clash Display type), 3D store concept → completed showroom with Michelin and Continental displays. Vision: `vision-3d-01..03.jpg`. Execution: `event-01..05.jpg`. **Vision/Execution slider.**
5. **Built By Her: Startup Pitch Battle** (`built-by-her`): Corporate. Accelerate Prosperity and The Asia Foundation. "Discover top women-led startups | Connect with a like-minded network | Explore emerging markets insights." 2 October 2024, D Lab, Aga Khan University, Karachi. Also Built By Her 5.0. Collateral: `design-collateral-01..02.jpg`; event: `event-01..09.jpg`.
6. **AKDN MOU Signing, Serena Hotel** (`akdn-mou-serena`): Corporate. "Catalyzing Inclusive Growth: Expanding Access to Finance for Small Businesses and Startups" (Accelerate Prosperity, with partners including KfW, the EU and Canada on the backdrop). Images: `event-01..06.jpg`.
7. **KPCTA Terichmir Expedition Closing Ceremony 2025** (`terichmir-expedition-2025`): Corporate. For the Khyber Pakhtunkhwa Culture & Tourism Authority, marking 75 years since the first ascent of Terichmir. Blue LED stage, mountain-themed entrance tunnel and red carpet, expedition tent installation, ballroom setup. Images: `event-01..07.jpg`.
8. **Beaconhouse Model United Nations, BMUN '23** (`bmun-2023`): Corporate or Education. Large open-air opening ceremony and committee sessions. Images: `event-01..04.jpg`.
9. **Islamabad Street Food & Music Festival** (`islamabad-street-food-festival`): Commercial. Festival concept and branding: four themed food streets (Chinese, Indian, Local and more), stall planning (10×10 stalls, 20×20 and 30×30 corporate stalls) and a full venue layout plan. Images are design boards: `design-collateral-01..06.jpg` (`design-collateral-05.jpg` is the "ISLAMABAD Street Food and Music Festival" key visual; use it as the cover).
10. **Weddings** (`weddings`): Weddings, featured. Floral tunnel walkways, crystal chandeliers, fairy-light canopies, mehndi stages with marigold and colour, floor-seating dinners under string lights, "Team Bride" props. Images: `event-01..08.jpg`. Link: "Watch wedding highlights" → `https://me-qr.com/8UZSgrXc` (the profile's QR code target) plus Instagram reels: `https://www.instagram.com/reel/DRPWYFMjLFd/`, `https://www.instagram.com/p/DI3y1TXof1q/`, `https://www.instagram.com/reel/DJV1bD7IXnA/`.
11. **Branded merchandise** (`merchandise`): Design & Merch. Custom tote bags, bottles, mugs, notebooks, apparel and corporate gift kits. Images: `event-01..04` in `/images/projects/merchandise/`.

---

## 5. Sitemap and page specs

### Global
- Sticky, minimal header: logo left; nav **Work · Services · About · Process · Contact**; a yellow-highlighter CTA button **"Plan your event"**. Mobile: full-screen menu on notebook-paper background with doodle arrows.
- Floating **WhatsApp button** (bottom-right) → `https://wa.me/923485139418` with a pre-filled message. This is essential for the Pakistani market.
- Footer on low-poly gradient: logo, 3 city addresses, phones, email, socials, NTN, "Planning starts with doodling ✎", © year.

### `/` Home
1. **Hero** (low-poly background): big handwritten headline with doodles drawing in, e.g. "Planning starts with doodling" with the word *doodling* underlined by an animated squiggle, a sub-line ("…and ends with experiences people never forget"), two CTAs (View our work / Plan your event), and a **collage of 3–5 tilted polaroids** of the best photos (wedding tunnel, Startup Summit stage, Michelin booth, Terichmir stage) that fan out on load.
2. **Client logo marquee**: "Organizations that placed their trust in us…"
3. **What we do best**: 3 service cards with icons; the yellow highlighter on each title.
4. **Featured work**: a large asymmetric grid of featured projects with brush-stroke name tags; hover reveals category, city and year.
5. **Vision → Execution** showcase: one big compare slider (Pak Punjab Tyres or Michelin) with the copy "We sketch it. Then we build it."
6. **Chapter cards** on notebook paper: Weddings / Commercial / Corporate, each with its doodle (wedding bells, tickets, VIP pass), linking to filtered `/work`.
7. **Why choose us**: 3 dark icon circles.
8. **Process teaser**: a compact version of the 11-step zig-zag; link to `/process`.
9. **Team teaser**: the row of circular portraits on a line.
10. **CTA band**: "Let's make this a crescendo of success together!" with a button to contact.

### `/work`
Filterable masonry grid (All · Weddings · Corporate · Commercial · Spatial & Retail · Design & Merch). Filter via URL search param so it's shareable. Cards: cover image, brush tag title, category chip.

### `/work/[slug]`: case study template
Hero image with brush-tag title; meta row (client · partners · city/venue · year · category); summary; "What we did" checklist with doodle ticks; Vision/Execution slider (if available); "Designs Collateral" section in a polaroid grid; full gallery with lightbox; external links (reels/videos); "Next project" navigation; CTA.

### `/services`
The three pillars expanded, each with a sub-service list, a relevant photo, and the projects that show it.

### `/about`
Story (the About copy), "three cities, nationwide" with a stylised Pakistan map or city pins (Karachi, Lahore, Islamabad/Rawalpindi), Why Choose Us, full team grid, full client grid.

### `/process`
The 11-step workflow as a scroll-driven, hand-drawn zig-zag path; each dot lights up yellow as you scroll and reveals its step text.

### `/contact`
Low-poly background. Left: inquiry form with name, email, phone (PK format), **event type** (Wedding / Corporate / Commercial / Brand activation / Production only / Digital marketing / Other), **city**, **tentative date**, **approx. guests**, **budget range (PKR)**, and message. Success state is a hand-written "Thank you! We'll get back to you soon ♥" with a heart doodle. Right: three office cards with addresses, embedded Google Maps links (links, not heavy iframes), phones, email and WhatsApp.

### Also include
- `not-found.tsx` page: "Oops, this page got lost in planning", with doodles.
- A **"Download company profile"** button (place the PDF at `/public/eventronex-company-profile.pdf`; I'll add the file).

---

## 6. SEO, performance, accessibility

- Metadata API on every page; strong titles like "EventroneX | Event Management, Weddings & Production in Lahore, Karachi & Islamabad".
- `app/sitemap.ts`, `app/robots.ts`, Open Graph images (a static branded OG image is fine; generate one per case study with `next/og` only if it works under `next start` on Node, otherwise use static).
- JSON-LD `Organization` + `LocalBusiness` (type `EventPlanner` if valid, else `ProfessionalService`) with all three addresses, phones and email; `CreativeWork` for each case study.
- The source images came out of a PDF and are around 800–1,400px wide. Use `next/image` with proper `sizes`, `placeholder="blur"` (static imports or generated blurDataURL), lazy-loading below the fold, and never upscale beyond native size in a way that looks soft. Hero collage images should be shown at modest sizes. Structure the code so higher-res originals can be swapped in later with no code changes.
- Lighthouse targets: Performance ≥ 90, Accessibility ≥ 95, SEO 100. Fonts via `next/font` (no layout shift). The procedural low-poly SVG must be lightweight (cap the triangle count, memoise it).
- Every image gets meaningful `alt` text. Colour contrast: dark text on yellow highlighter is fine; never put white text on the pale gradient areas. Full keyboard navigation for the menu, filter, slider and lightbox.

---

## 7. Reusable components to build
`Logo`, `Highlight` (yellow sticker label), `BrushTag` (purple/pink/blue paint blob with handwritten text), `Doodle` (animated inline SVG set: underline, arrow, burst, triangles, star, heart), `NotebookSection`, `LowPolyBackground`, `PolaroidStack`, `ProjectCard`, `VisionExecution` (compare slider), `Gallery` (lightbox), `LogoMarquee`, `TeamTimeline`, `ProcessPath`, `ServicePillar`, `WhatsAppFab`, `InquiryForm`, `SectionHeading` (handwritten title + doodle).

---

## 8. Assets folder (already organised; copy to `public/images/`)
```
brand/     logo-eventronex.png, bg-lowpoly-gradient.jpg, bg-notebook-paper.jpg,
           purple-/pink-/blue-brush-label.png, yellow-highlight-arrow.png,
           doodle-*.png (arrow, birds, clients-stars, clouds, flower, heart-balloon,
           pink-burst, rain-lines, squiggle-underline, sun, tickets, triangles, vip-pass,
           wedding-bells), icon-cost-effective.png, icon-original-quality.png,
           icon-flexibility.png, icon-digital-marketing.png
team/      11 portraits (filenames = person slugs)
clients/   14 logos
projects/  <slug>/event-NN.jpg, vision-3d-NN.jpg, layout-3d-NN.jpg,
           design-collateral-NN.jpg, goodies-NN.jpg
```
Some files under `projects/` are photo collages rather than single photos (for example `startup-summit-2025-gb/event-07.jpg`, `event-08.jpg`). Look at each image, and don't use a collage as a cover or hero.

---

## 9. Quality bar and how to work
- Make it feel **designed, not templated**. The doodle-notebook + rainbow-production contrast is the concept, so commit to it. Generous whitespace, big handwritten headings, tactile tilted elements, joyful but not chaotic.
- Mobile-first. Check 375px, 768px, 1280px and 1440px. No horizontal scroll.
- After building, run `npm run lint` and `npm run build` and fix everything. Then give me a short summary of what was built, anything you couldn't do, and a checklist of content I need to supply (high-res photos, confirmed Instagram link, domain, SMTP credentials).
