# Strategic Noir â€” Personal Brand Portfolio

Persian-first bilingual personal portfolio with responsive editorial layouts, reduced-motion-aware GSAP storytelling, SEO metadata, and print CV.

## Run locally
Requirements: Node.js ^22.23.4 or >=24.22.1 (Payload CMS runtime requirement) and npm.

```bash
npm install
npm run dev
```

Open `http://localhost:3000`. Production checks: `npm run typecheck`, `npm run lint`, `npm run build`; browser viewport and interaction QA: `npm run qa`; preview with `npm run start`.

## Edit content
- `src/content/profile.ts` â€” identity/contact.
- `src/content/projects.ts` â€” project statuses, scope, deliverables.
- `src/content/translations.ts` â€” Persian and English copy.
- `CONTENT_GAPS.md` â€” facts/assets needed before publishing.

Unconfirmed data is marked as placeholder or withheld. Contact actions stay unavailable until real URLs are set.

## Routes
- `/` — portfolio (Persian default; language switch uses `?lang=en` and `?lang=fa`).
- `/cv?lang=fa` or `/cv?lang=en` — print-oriented CV; use browser Print / Save as PDF.
- `/blog` — Payload-powered journal, published posts only; `/blog/[slug]` article detail.
- `/blog/category/[slug]` and `/blog/tag/[slug]` — taxonomy archives (paginate under `/page/[page]`); `/blog/page/[page]` — paginated journal archive.
- `/admin` — Persian, RTL CMS dashboard. `/studio` redirects here for compatibility.

## Blog CMS setup (Payload CMS)
The content management panel is integrated directly into Next.js and uses Payload CMS with a local SQLite database. The admin interface is Persian and right-to-left, including article fields, categories, tags, media uploads, publication workflow, and SEO controls.

1. Run `npm install` and `npm run dev`, then open `http://localhost:3000/admin/create-first-user` to create the first administrator account. This is a one-time setup; keep the account credentials private.
2. Sign in at `http://localhost:3000/admin`. Create a category/tag as needed, then add an article. Set the title, slug, summary, cover image and alt text, rich-text body, publication date/status, and SEO fields. Drafts and future-scheduled articles are not shown publicly.
3. The local SQLite database is stored at `data/content.sqlite`; uploaded media are stored in `public/media/`. Both locations are ignored by Git. In Docker or another persistent deployment, mount durable volumes for both paths so content and uploads survive container recreation.
4. Set `PAYLOAD_SECRET` to a long random server-only value and `DATABASE_URL` to the persistent SQLite file location. Set `NEXT_PUBLIC_SITE_URL` to the real HTTPS domain before allowing indexing.

The public article pages retain canonical metadata, Open Graph/Twitter tags, BlogPosting and BreadcrumbList JSON-LD, category/tag archives, and CMS-aware sitemap output. Blog routes render on demand so the application does not need remote CMS access or article data during its production build.
## Design & motion architecture
See `DESIGN.md` and `design-system/personalbrand/MASTER.md`. The main portfolio content is server-rendered; the header and reading-progress bar are small client islands. CSS animates the hero entrance and orbital mark. GSAP + ScrollTrigger are dynamically imported only after the first scroll for in-view chapter reveals and the process path, with scoped context cleanup. Reduced-motion support leaves content visible and skips the animation layer. Mobile avoids pinning and horizontal scroll. A generated Open Graph image and custom SVG site icon are included.

Set `NEXT_PUBLIC_SITE_URL` to the real production origin before launch. Canonical metadata, sitemap output, robots indexing permission, and Person JSON-LD are intentionally gated until the real domain and a verified profile name exist.

## Dependencies
Next.js App Router + React + TypeScript, Payload CMS with SQLite and Lexical rich-text editor, GSAP/ScrollTrigger, Lucide React, and self-hosted Fontsource Estedad/Geist/Geist Mono variable fonts (SIL OFL 1.1).
