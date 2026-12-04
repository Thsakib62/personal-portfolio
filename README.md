# Tahmid Hasan Sakib — Research & Engineering

Static React portfolio for graduate research, engineering projects, publications, and professional background. It uses React, TypeScript, Vite, React Router, Motion, Lucide, and Tailwind CSS v4. It has no backend or analytics.

## Run and verify

Use Node.js 22.12+ and npm.

```sh
npm ci
npm run dev
npm run format:check
npm run typecheck
npm run build
npm test
```

`npm test` runs Playwright against the production build. It uses `/usr/bin/chromium` when available, or `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH`; otherwise install Chromium with Playwright. Browser coverage includes desktop, tablet, mobile, direct routes, filters, case-study navigation, themes, keyboard behavior, and automated axe scans.

`npm run test:preview` is a separate, opt-in live Cloudflare Pages smoke suite. It requires both `PREVIEW_BASE_URL` and `PREVIEW_PROJECT`, accepts only an explicit preview-style `*.pages.dev` URL, and never starts a local server. Do not run it until a real preview deployment has been separately authorized. See `CLOUDFLARE_PREVIEW_VERIFICATION.md` for the command and scope.

`npm run test:release-local` reuses the applicable Preview smoke scenarios against a locally served `dist` build. Cloudflare-only noindex and missing-document HTTP checks remain in `test:preview`; the local run checks the build inventory for removed PDFs because Vite's SPA fallback differs from Pages.

## Structure

- `src/data/portfolio.ts` — structured profile, verified contact links, independent and earlier projects, publication records, skills, education, experience, mentoring, achievements, and navigation.
- `src/data/researchProjects.ts` — graduate research case studies and references to six approved research figures.
- `src/data/models.ts` — project and publication types plus a guarded same-origin PDF path.
- `src/pages/Home.tsx` — selected research, publication, and background preview.
- `src/pages/Research.tsx` — themes and searchable, category/year-filterable publication record.
- `src/pages/Projects.tsx` — project index, filters, and reusable detail route at `/projects/:id`.
- `src/pages/Sections.tsx` — experience, education, a single resume preview, contact, and 404.
- `src/components` and `src/styles.css` — shared design system, themes, navigation, figure viewer, and reusable cards.
- `CONTENT_TODO.md` — unresolved verification and assets.

The Research page separates the published journal article, published conference papers, an extended abstract/poster contribution, and two manuscripts under review. BibTeX actions appear only for published conference records with the required citation fields. Final publisher metadata and any stronger individual-contribution claims remain subject to the evidence limits in `CONTENT_TODO.md`.

The site contains one approved professional portrait, six approved research figures, and one owner-approved engineering resume PDF in `public/documents/`. The Resume page offers a native browser preview, open link, and same-origin download. It hosts no research video or paper PDF. Contact uses owner-authorized institutional email and professional profiles; it has no phone number or contact form. The exact resume PDF itself includes owner-approved personal contact information.

The downloadable PDF is the owner's finalized two-page engineering resume. Earlier specialized public downloads were removed. Editable DOCX sources and private verification records are not part of this repository. The PDF URL is set in `src/data/portfolio.ts`; a replacement requires separate owner approval and integrity checks.

## Hosting

For a future production release, Cloudflare Pages Git integration can use `main` as the production branch, build command `npm run build`, and output directory `dist`. Connecting `main` may immediately publish the site; do so only after explicit launch approval. The committed `.nvmrc` requests Node 24; verify the resolved version in the Pages build log. Pages' built-in SPA fallback serves React Router deep links without a root `404.html` or `_redirects` rule. `public/documents/404.html` is intended for missing PDF paths; verify the actual HTTP 404 on a Pages preview. See `CLOUDFLARE_LAUNCH_CHECKLIST.md` and `CLOUDFLARE_PREVIEW_VERIFICATION.md` for controlled setup and release gates. No Cloudflare deployment is performed by repository preparation.
