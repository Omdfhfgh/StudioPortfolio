# Studio Portfolio

Premium bilingual portfolio site for an independent two developer digital studio. The project lives at `D:\StudioPortfolio` and uses Next.js App Router, TypeScript, Tailwind CSS v4, next-intl, Motion, Zod, Sharp, and Resend.

## Run locally

```powershell
Set-Location D:\StudioPortfolio
npm install
npm run dev
```

Open [http://localhost:3000/en](http://localhost:3000/en) or [http://localhost:3000/ar](http://localhost:3000/ar).

## Checks and production build

```powershell
npm run verify
npm run start
```

`test:e2e` builds the app and starts an isolated production server on port 3100 automatically. If Playwright browsers are not installed on a new machine, run `npx playwright install chromium` once.

`verify` runs ESLint, TypeScript, unit tests, a production build, and browser checks. Browser coverage includes every localized page and project, metadata, form validation, filtering, mobile navigation, keyboard-operated galleries, responsive widths (375/768/1440px), axe accessibility checks, security headers, and contact API rejection paths. Responsive screenshots are saved in `test-results/`. Unit checks cover bounded request parsing and the Redis transport contract; live Resend delivery requires your configured services.

A local mobile Lighthouse run measured performance at 98 (English) and 85 (Arabic), with accessibility and best practices at 100 for both. These are local lab measurements, not production guarantees. The preview deliberately blocks indexing and uses a localhost canonical URL; repeat SEO validation after setting the production origin and enabling indexing.

## Environment setup

Copy `.env.example` to `.env.local` and set values before launch. `.env.local` is ignored by Git.

Required for production contact delivery:

- `RESEND_API_KEY`
- `CONTACT_FROM_EMAIL`
- `CONTACT_TO_EMAIL`
- `UPSTASH_REDIS_REST_URL`
- `UPSTASH_REDIS_REST_TOKEN`
- `RATE_LIMIT_SALT` with at least 32 random characters
- `TRUSTED_IP_HEADER` set to a header written by the deployment proxy

Set `NEXT_PUBLIC_SITE_URL` to the final HTTPS origin. Keep `NEXT_PUBLIC_SITE_INDEXABLE=false` until the public content, domain, and contact configuration are ready. Change it to `true` at launch to enable the sitemap and crawling.

## Content updates

- Project content lives in [`src/content/projects.ts`](src/content/projects.ts). Add a validated project object with English and Arabic fields; the work index, case study, gallery, related project, metadata, and sitemap pick it up automatically.
- Service content lives in [`src/content/services.ts`](src/content/services.ts).
- Page copy and interface translations live in [`src/content/pages.ts`](src/content/pages.ts) and [`src/i18n/messages.ts`](src/i18n/messages.ts).
- Replace the illustrative visuals in `public/projects/` by updating the paths in the project data. Run `npm run assets` only when you want to regenerate the included concept artwork.

## Brand asset

The primary path is `public/brand/official-logo.svg`, used in the navigation, footer, icon route, and structured metadata. The original attachment was not available as a local binary, so this file is a provisional vector reconstruction of the supplied visual. Replace it with the original SVG when available. Also update `public/favicon.svg` and the branding in `public/images/share.svg`, then regenerate `share.png` with `npm run assets`. Use `NEXT_PUBLIC_BRAND_LOGO` for a different header/footer asset path.

## Routes

- `/en`, `/ar`
- `/en/work`, `/ar/work`
- `/en/work/[slug]`, `/ar/work/[slug]`
- `/en/services`, `/ar/services`
- `/en/about`, `/ar/about`
- `/en/contact`, `/ar/contact`
- `/en/privacy`, `/ar/privacy`
- `/sitemap.xml`, `/robots.txt`, `/manifest.webmanifest`, `/icon.svg`

## Launch checklist

The current portfolio entries are explicitly labeled illustrative concepts. Replace them with verified work and real screenshots before publishing. Configure the studio email, WhatsApp, LinkedIn, GitHub, legal privacy details, final domain, and Resend/Upstash credentials. The contact endpoint intentionally reports setup availability until those server credentials are present.
