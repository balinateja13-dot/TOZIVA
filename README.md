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

## Enquiry form backend

Both enquiry forms use React Hook Form and Zod validation, show field-level errors and loading/success/error states, and include a honeypot. Submission requires an HTTPS endpoint configured with `VITE_LEAD_ENDPOINT`; no lead is sent or stored when it is unset. The default configuration therefore displays a clear “not configured” error after valid input.

The endpoint should validate the submitted schema again on the server, apply rate limiting and spam controls, store or deliver data securely, and define retention/access policies. The browser request omits credentials and never includes a privileged key. Test the configured endpoint end-to-end before representing the forms as live. The privacy and terms pages are drafts and need qualified review before publication.

## Deployment with GitHub Pages

The `.github/workflows/deploy.yml` workflow builds the site and publishes `dist/` to GitHub Pages whenever changes are pushed to `main`, or when manually triggered from the Actions tab. It configures Vite and React Router for the repository’s Pages subpath, emits `404.html`, and generates canonical URLs and a sitemap using the standard `https://<owner>.github.io/<repository>` address.

Enable **Settings → Pages → Build and deployment → GitHub Actions** if it is not already enabled. GitHub Pages must be available for the repository’s visibility and account plan. After the first successful workflow run, the deployment URL appears in the Pages settings and the workflow summary.

## Project structure

- `src/components/` — navigation, forms, metadata, cards and shared UI
- `src/layouts/` — shared website shell and page transitions
- `src/pages/` — route-level experiences
- `src/data/` — editable service, industry, article and brand configuration
- `src/schemas/` — form validation schemas
- `src/services/` — configurable lead submission client
- `src/styles.css` — Tailwind entry point and design system styles
- `public/logo/` — editable dark/light wordmarks, vertical marks and geometric T monogram
