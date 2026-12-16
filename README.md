# TOZIVA Group website

A responsive corporate website built with React, TypeScript, Vite, Tailwind CSS, Framer Motion, Lucide React, React Router, React Hook Form and Zod. The design combines a dark cinematic Gateway theme with light editorial sections and uses the original artwork supplied for this project.

## Local development

```sh
npm install
npm run dev
```

The site runs at the local address printed by Vite. Validate types and create a production build with:

```sh
npm run typecheck
npm run build
npm run preview
```

The build regenerates optimized WebP derivatives from the clean architectural artwork in `assets/source/`; generated images are written to `public/images/`.

## Routes

- `/` — cinematic homepage
- `/about` — introduction, mission, vision, philosophy, values and configurable leadership profiles
- `/services` — service catalogue and five-step engagement process
- `/services/venture-advisory`
- `/services/financial-strategy`
- `/services/technology-ai`
- `/services/people-operations`
- `/services/growth-venture-studio`
- `/industries` — six sector focus areas
- `/venture-studio` — venture-building approach and partnerships
- `/insights` — searchable, filterable illustrative articles
- `/insights/:slug` — individual article pages
- `/careers` — culture, pathways, openings status and career enquiry
- `/contact` — validated consultation enquiry
- `/privacy-policy` and `/terms` — draft legal pages requiring review
- `/404` — branded not-found page; the production build also emits `404.html`

## Site configuration

Copy `.env.example` to `.env.local` and set only verified public values. `VITE_PUBLIC_SITE_URL` is used for canonical tags and sitemap generation. Without a verified site URL, the build intentionally skips the sitemap rather than publishing an invented domain. Contact email and social links remain hidden unless configured.

Leadership profiles are data-driven in `src/data/site.ts`. Article samples are stored in `src/data/articles.ts` and explicitly marked illustrative until reviewed and approved.

## Enquiry form email delivery

Both enquiry forms validate entries, show loading/success/error states, and include a honeypot. GitHub Pages builds now send enquiries through FormSubmit to the repository owner's public GitHub email, so no additional endpoint secret is needed for the default inbox. To use a different inbox, add a repository Actions secret named `VITE_LEAD_ENDPOINT` with the value `https://formsubmit.co/ajax/<inbox-email>`; the secret overrides the default. For local development, set `VITE_LEAD_ENDPOINT` in `.env.local`.

The browser sends a URL-encoded request to avoid an extra cross-origin preflight and stops waiting after eight seconds; a timeout is indeterminate, so check the inbox before submitting again. FormSubmit requires the inbox owner to confirm its activation email on first use. The endpoint is visible to site visitors and must not contain credentials. FormSubmit receives enquiry data, so review its privacy and retention terms before publishing. The privacy and terms pages are drafts and need qualified review before publication.

## Deploy to GitHub Pages

The `.github/workflows/pages.yml` workflow builds and deploys to GitHub Pages on pushes to `main` and can also be started manually from **Actions**. The production site is published at `https://balinateja13-dot.github.io/TOZIVA/`. The build uses the configured FormSubmit endpoint described above. To route enquiries to a different inbox, set the `VITE_LEAD_ENDPOINT` Actions secret.

## Deploy to Vercel with GitHub Actions

The `.github/workflows/deploy.yml` workflow builds and deploys this Vite SPA to Vercel. Pushes to the GitHub repository’s default branch create production deployments; pushes to other branches create preview deployments. The `vercel.json` rewrite supports direct links to React Router routes.

One-time setup:

1. Create a Vercel project for this repository. Set the framework preset to Vite, the build command to `npm run build`, and the output directory to `dist`. If you connect the repository to Vercel, disable automatic Git deployments to avoid duplicate deployments; this workflow handles them.
2. Add these GitHub repository Actions secrets: `VERCEL_TOKEN`, `VERCEL_ORG_ID`, and `VERCEL_PROJECT_ID`. Create a token in Vercel account settings; find the organization and project IDs in project settings or `.vercel/project.json` after running `vercel link`.
3. Add Vercel project environment variables for `VITE_PUBLIC_SITE_URL` (the production `https://<project>.vercel.app` URL or your custom domain) and `VITE_LEAD_ENDPOINT` (the verified FormSubmit endpoint), for Production and Preview as appropriate.
4. Push to the default branch. The deployment URL is printed in the **Actions** run log; Vercel also provides a public `*.vercel.app` URL. Add a custom domain from the Vercel project’s **Settings → Domains** if desired.

The Vercel project environment must contain any required `VITE_` variables because the frontend is built in GitHub Actions. These values are included in browser code; do not put credentials in them.

## Project structure

- `src/components/` — navigation, forms, metadata, cards and shared UI
- `src/layouts/` — shared website shell and page transitions
- `src/pages/` — route-level experiences
- `src/data/` — editable service, industry, article and brand configuration
- `src/schemas/` — form validation schemas
- `src/services/` — configurable lead submission client
- `src/styles.css` — Tailwind entry point and design system styles
- `public/logo/` — editable dark/light wordmarks, vertical marks and geometric T monogram
