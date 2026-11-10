# Strategic Noir — Personal Brand Portfolio

Persian-first bilingual personal portfolio with responsive editorial layouts, reduced-motion-aware GSAP storytelling, SEO metadata, and print CV.

## Run locally
Requirements: Node.js 20.9+ (Node 24 recommended) and npm.

```bash
npm install
npm run dev
```

Open `http://localhost:3000`. Production checks: `npm run typecheck`, `npm run lint`, `npm run build`; browser viewport and interaction QA: `npm run qa`; preview with `npm run start`.

## Edit content
- `src/content/profile.ts` — identity/contact.
- `src/content/projects.ts` — project statuses, scope, deliverables.
- `src/content/translations.ts` — Persian and English copy.
- `CONTENT_GAPS.md` — facts/assets needed before publishing.

Unconfirmed data is marked as placeholder or withheld. Contact actions stay unavailable until real URLs are set.

## Routes
- `/` — portfolio (Persian default; language switch uses `?lang=en` and `?lang=fa`).
- `/cv?lang=fa` or `/cv?lang=en` — print-oriented CV; use browser Print / Save as PDF.
- `/blog` — Sanity-powered journal, published posts only; `/blog/[slug]` article detail.
- `/blog/category/[slug]` and `/blog/tag/[slug]` — taxonomy archives (paginate under `/page/[page]`); `/blog/page/[page]` — paginated journal archive.
- `/studio` — embedded Sanity Studio content admin (Sanity account authentication and project roles).

## Blog CMS setup (Sanity)
The editorial backend is Sanity Content Lake with the official `next-sanity` Next.js integration. Studio is embedded in this Next.js app; schemas are in `sanity/schemas/`. No database is self-managed by this repository.

1. Create a Sanity project and a `production` dataset in the Sanity dashboard. Add `http://localhost:3000` and the real production origin to Sanity project API CORS origins.
2. Set `NEXT_PUBLIC_SANITY_PROJECT_ID` and `NEXT_PUBLIC_SANITY_DATASET` in the app environment. If the dataset is private, also set server-only `SANITY_API_READ_TOKEN` with read-only permission. Do not put a write token in the website environment.
3. Set `SANITY_REVALIDATE_SECRET` to a strong random secret and configure a Sanity webhook for create/update/delete events, filtered to `_type in ["post", "category", "tag", "author"]`. POST to `/api/sanity/revalidate` with `Authorization: Bearer <secret>` and JSON projection `{_type, "slug": slug}`. This immediately expires cached public blog/sitemap data. Without the webhook, freshness is bounded by the five-minute revalidation interval.
4. In Sanity Studio, create an author, category, and tags; then create posts. Set slug, cover image and alt text, rich text, SEO title/description/canonical/noindex, and publication datetime. Draft documents and future-scheduled posts are not rendered or included in the sitemap.
5. Invite only trusted editor accounts in the Sanity project dashboard and grant least-privilege roles. Sanity authenticates the `/studio` interface; no CMS mutation token is shipped to the browser.

Fields include editable and uniqueness-validated slug, rich text blocks/inline images, required cover and alt text, excerpt, author, categories, tags, publication/update datetime, SEO title/description, same-domain custom canonical and noindex. Public article pages render server-side with Open Graph/Twitter metadata, BlogPosting and BreadcrumbList JSON-LD; sitemap is CMS-aware and refreshed every five minutes. The Studio palette is themed in Strategic Noir brass/dark tones, and its content schema labels are Persian. The listing and article body are Persian RTL and responsive.

For deployment, set `NEXT_PUBLIC_SITE_URL` to the real HTTPS origin and the Sanity environment variables in the deployment platform's build/runtime environment, then redeploy. `robots.txt` intentionally disallows indexing if the canonical origin is missing or invalid. The site host must support the Next.js server routes (including `/api/sanity/revalidate`) and not be configured as a static export.

## Design & motion architecture
See `DESIGN.md` and `design-system/personalbrand/MASTER.md`. The main portfolio content is server-rendered; the header and reading-progress bar are small client islands. CSS animates the hero entrance and orbital mark. GSAP + ScrollTrigger are dynamically imported only after the first scroll for in-view chapter reveals and the process path, with scoped context cleanup. Reduced-motion support leaves content visible and skips the animation layer. Mobile avoids pinning and horizontal scroll. A generated Open Graph image and custom SVG site icon are included.

Set `NEXT_PUBLIC_SITE_URL` to the real production origin before launch. Canonical metadata, sitemap output, robots indexing permission, and Person JSON-LD are intentionally gated until the real domain and a verified profile name exist.

## Dependencies
Next.js App Router + React + TypeScript, Sanity Content Lake/Studio with `next-sanity`, GSAP/ScrollTrigger, Lucide React, and self-hosted Fontsource Estedad/Geist/Geist Mono variable fonts (SIL OFL 1.1). No self-managed database is required; the CMS needs a Sanity project ID and optional private-dataset read token plus a server-only webhook secret. UI UX Pro Max and Impeccable design skills installed. 21st.dev CLI search/code retrieval was authenticated and verified; the MCP server itself was not exposed in the connected tool list. Scrolltide MCP was not exposed in the connected tool list.
