# EventroneX: Planning Experiences

Portfolio website for EventroneX, an event management, production and digital marketing agency
in Lahore, Karachi and Islamabad. Built with Next.js (App Router), TypeScript, Tailwind CSS v4 and Motion.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # regenerates image metadata, then builds
npm run start
npm run lint
```

- **Content:** `src/content/*`: site details, projects, team, clients, services, process.
- **Brand components:** `src/components/`: `Highlight`, `BrushTag`, `Doodle`, `LowPolyBackground`,
  `NotebookSection`, `VisionExecution`, `PolaroidStack`, `ProcessPath`, `Gallery` and more.
- **Low-poly background:** generated procedurally in `src/lib/lowpoly.ts` and served as static SVGs from `/bg/*.svg`.
- **Images:** `scripts/generate-image-meta.mjs` writes sizes and blur placeholders to `src/content/image-meta.json`.
- **Contact form:** `src/components/InquiryForm.tsx` validates the inquiry and opens WhatsApp with it pre-filled (email link as a fallback). No server, mailbox or SMTP needed.

Deployment: see [DEPLOYMENT.md](DEPLOYMENT.md).
