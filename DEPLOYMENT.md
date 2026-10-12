# Deploying the EventroneX website

The site is a standard Next.js app with no database and no Vercel-only features. Every page is
statically generated at build time; the only server code is the contact form
(`/api/contact`) and Next's image optimiser (powered by `sharp`). Anything that can run
`npm run build && npm run start` on **Node 20+** can host it.

## Environment variables

Set these on whichever host you use (copy `.env.example` to `.env.local` for local dev):

| Variable | Example | Notes |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | `https://eventronex.com` | Used for canonical URLs, sitemap, Open Graph and JSON-LD. **Set before building.** |
| `SMTP_HOST` | `smtp.hostinger.com` | Any SMTP server works. |
| `SMTP_PORT` | `465` | 465 = SSL. 587 = STARTTLS. |
| `SMTP_USER` | `hello@eventronex.com` | Also used as the "From" address. |
| `SMTP_PASS` | `••••••` | Mailbox password or app password. |
| `CONTACT_TO` | `eventronex@gmail.com` | Where inquiries are delivered. Falls back to the email in `src/content/site.ts`. |

If SMTP isn't configured, the form shows a friendly "email us or WhatsApp us" message instead of failing silently.

## A) Vercel

1. Push the repo to GitHub/GitLab/Bitbucket.
2. In Vercel: **Add New → Project → Import** the repo. The framework is detected automatically.
3. Under **Settings → Environment Variables**, add the variables above.
4. Deploy. Vercel runs `npm run build` (which first regenerates image metadata via `prebuild`).
5. Add your domain under **Settings → Domains**.

Note: on Vercel the contact form's rate limiter is in-memory per serverless instance, so it is best-effort there. On Hostinger it is exact.

## B) Hostinger (Node.js web app)

1. In hPanel open **Websites → Add website → Node.js app** (or **Advanced → Node.js** on VPS / Cloud plans).
2. Connect the Git repository, or upload the project (without `node_modules` and `.next`).
3. Settings:
   - **Node version:** 20 (or 22)
   - **Install command:** `npm install`
   - **Build command:** `npm run build`
   - **Start command:** `npm run start`
   - **Port:** Next listens on `PORT` if Hostinger provides it, otherwise on 3000.
4. Add the same environment variables (set `NEXT_PUBLIC_SITE_URL` to the final domain *before* the build).
5. Point the domain: in **Domains → DNS**, point the A record to the Hostinger app (or attach the domain in the Node.js app settings), then enable SSL.
6. For email, create a mailbox (for example `hello@eventronex.com`) under **Emails** and use `smtp.hostinger.com`, port `465`.

### On a plain VPS (any provider)

```bash
nvm use            # reads .nvmrc → Node 20
npm ci
npm run build
PORT=3000 npm run start   # put behind nginx/Caddy and a process manager such as pm2
```

## Updating content

- Company details, phones, addresses and social links: `src/content/site.ts`
- Projects: `src/content/projects.ts` (alt text in `src/content/alts.ts`)
- Team, clients, services, process steps: the other files in `src/content/`
- Images live in `public/images/`. To use higher-resolution photos, **replace the file with the same name**: sizes and blur placeholders are regenerated automatically on the next build (`npm run images:meta` does it manually).
- Company profile PDF: place it at `public/eventronex-company-profile.pdf`.
