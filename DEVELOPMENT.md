# Development notes: YAFOAM: Youth & Families on a Mission (test build)

Mississauga organisation empowering youth and families: mentorship, mental health, newcomer services.

- Live domain: youthandfamilyonamission.com (found in code; confirm)
- Host: HostGator; youthandfamilyonamission.com is served from `/public_html/website_7825feb0` on the cPanel account `irineashu`
- Design and audience: see `brand-dna.md`. Placeholders: `PLACEHOLDERS.md` (create it when you find one).

## Studio rules (Jacques' web studio: apply to every task)
- This site must look custom-made for this client, never like a template. Never reuse another client's palette, font pairing, layout rhythm or signature element. No generic AI layout (centered hero + 3 icon cards + testimonial slider + CTA band) unless Jacques asks for it.
- Read `brand-dna.md` in this repo before any design or content change. Items marked ❓ are not confirmed: ask, don't invent.
- Real copy and real photos only. Never invent reviews, testimonials, statistics, people or partner logos. Every placeholder goes in `PLACEHOLDERS.md`.
- Done means: `npm ci && npm run build` passes, you checked desktop and mobile yourself, alt text, AA contrast, page titles/descriptions, compressed images.
- Push to the deploy branch only after the build passes and the change is verified (pushing deploys the live site). Never commit secrets.
- Report to Jacques in plain language, no jargon, with the live link. Anything he must do himself (secrets, DNS, accounts): click-by-click steps.
- Studio stack (zero recurring cost): client's own host via GitHub Actions FTP deploy; Cloudflare free in front; images in Cloudinary or the repo; video on YouTube or Mux (store the public Playback ID, never the Asset ID); forms via Web3Forms; editing via Pages CMS + Sveltia at `/admin`. No Vercel Hobby or Netlify for client sites.
- Commits and pull requests: author is Jacques Mofa <245858745+jacquesmofa@users.noreply.github.com>. No co-author, session or tool attribution lines in commit messages or pull request descriptions (owner decision, 28 Nov 2026).

## Stack and build
- Originally a Readdy export: Vite + React + TypeScript + Tailwind + React Router, i18next installed.
- Install and build: `npm ci && npm run build` → output in `dist/`.
- Dev preview: `npm run dev`.
- Routes: `/`, `/about`, `/community`, `/contact`, `/family-services`, `/get-involved`, `/get-support`, `/programs`, `/resources`, `/youth-services`.

## Deploy
- `.github/workflows/deploy.yml`: push to `main` → build → FTP upload of `dist/` to `/` (secrets `FTP_SERVER`, `FTP_USERNAME`, `FTP_PASSWORD`). This is a test repo: confirm where the FTP account points before pushing (the live domain is served from `/public_html/website_7825feb0`). Studio standard workflow to copy: `jacquesmofa/SANKOFA/.github/workflows/deploy.yml`.

## Share previews and SEO (11 Nov 2026)
- `src/content/seo.json`: per-page title, description and share picture (real pantry photos on Cloudinary). `SeoSync.tsx` applies it in the browser; `scripts/social-pages.mjs` (inside `npm run build`) writes one static page per address into `dist/` plus `sitemap.xml`, so Facebook, WhatsApp, LinkedIn and X show the right preview.
- `public/.htaccess` (now in the repo, replaces the catch-all one on the server): https, clean addresses, per-page files, SPA fallback, caching. `public/robots.txt` added.

## Where things live
- Pages: `src/pages/<page>/` (one folder per page, sections in `components/`). Routes: `src/router/`.
- Text, images and links are mostly hard-coded inside the page components (`src/pages/<page>/components/*.tsx`).
- Next studio step for this site: move client-facing content into `src/content/*.json` and wire up both editors (Pages CMS + Sveltia at `/admin`), exactly like `jacquesmofa/CAWAP` (see its DEVELOPMENT.md and `scripts/studio-tools/` for `extract.mjs`, `snapshot.mjs`, `compare.mjs`). Verify with before/after snapshots that visitors see no change.

## Known issues (found 10 Nov 2026)
- 44 Readdy AI placeholder image URLs (`readdy.ai/api/search-image`) are still in the code. Replace them with real photos and track the rest in `PLACEHOLDERS.md`.
- Stripe/checkout code exists: check whether it is actually connected before telling anyone that payments work.
- The unconfirmed '5,000+ youth annually, 90% completion' claim was removed from the meta description (11 Nov). Re-add only if the client confirms it.
- A second, single-file prototype exists in `jacquesmofa/YOFOAM_Test` (YOFOAM.html).
- Design overlap with other clients: Navy + gold shared with Kwetu/LDII family. Peach is the distinctive note to build on.
