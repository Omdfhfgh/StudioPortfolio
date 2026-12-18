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

Contact form delivery goes through Web3Forms, posted from the browser:

- `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` — defaults to the Kodar key when unset.

Web3Forms only accepts submissions from a browser on its free plan; a server-side call returns 403 until the plan is upgraded and the server IP is safelisted. The access key is a public form key: it can only deliver mail to the inbox configured on web3forms.com. `/api/contact` stays in the code for a paid server-side setup but the form does not use it.

Set `NEXT_PUBLIC_SITE_URL` to the final HTTPS origin. Keep `NEXT_PUBLIC_SITE_INDEXABLE=false` until the public content, domain, and contact configuration are ready. Change it to `true` at launch to enable the sitemap and crawling.

## Content updates

- Project content lives in [`src/content/projects.ts`](src/content/projects.ts). Add a validated project object with English and Arabic fields; the work index, case study, gallery, related project, metadata, and sitemap pick it up automatically.
- Service content lives in [`src/content/services.ts`](src/content/services.ts).
- Page copy and interface translations live in [`src/content/pages.ts`](src/content/pages.ts) and [`src/i18n/messages.ts`](src/i18n/messages.ts).
- Replace the illustrative visuals in `public/projects/` by updating the paths in the project data. Run `npm run assets` only when you want to regenerate the included concept artwork.

## Brand asset

The mark lives in `public/brand/kodar-mark.svg` (hexagon, braces, gold dot). It is used in the header, the favicon (`public/favicon.svg`, `public/icons/*`), the icon route and the share card. Regenerate the raster sizes and the share image with `npm run brand` after changing the SVG.

Display type is Alexandria, body type is Almarai, both self-hosted through `@fontsource` and imported in `src/styles/globals.css`. Arabic is the primary reading direction; the Latin fallbacks are set in the same file.

The site ships dark by default and carries a light theme built on the paper palette. The choice is stored in the `kodar-theme` cookie and applied on the server, so it survives reloads and never flashes the wrong theme. Do not hard-code colours in components; use the tokens in `:root` and `[data-theme='light']`.

## Admin

`/admin` edits the project list and uploads images. Sign in with `ADMIN_PASSWORD`; the session cookie is signed with `ADMIN_SESSION_SECRET`.

Storage is chosen with `ADMIN_STORAGE`:

- `local` writes `data/projects.json` and `public/uploads/` on the machine running the server. Use it in development, or on a host with a persistent disk.
- `github` commits `data/projects.json` and each uploaded image to the repository through the GitHub API. Use it on Vercel, where the filesystem is read-only and disposable.

For `github` mode create a fine-grained personal access token at <https://github.com/settings/personal-access-tokens>, limit it to this one repository, and give it **Contents: Read and write**. Nothing else is needed. Set:

```
ADMIN_STORAGE=github
GITHUB_TOKEN=github_pat_...
GITHUB_REPO=Omdfhfgh/StudioPortfolio
GITHUB_BRANCH=main
```

If the token or repository is missing, the admin dashboard says so and refuses to save instead of losing the change. Uploaded images are served from the repository's raw URL, so a new image appears immediately, without waiting for a redeploy.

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
