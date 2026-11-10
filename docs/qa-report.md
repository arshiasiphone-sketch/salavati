# Portfolio QA report

Date: 2026-11-03. Target: local optimized Next.js production build, served on `http://localhost:3000` with no production domain configured.

## Functional and responsive checks

- Playwright / headless Chrome: 1920, 1440, 1024, 768, 390, and 360 CSS px viewports; both `fa` and `en` routes (12 viewport/locale combinations).
- Horizontal overflow: none at tested widths.
- Language direction: `fa-IR` / RTL and `en` / LTR on page root.
- Mobile navigation: open, navigate/close, and 768px tablet dropdown. Escape closes the menu and restores focus to the toggle.
- Motion: CSS hero entrance appears when motion is allowed; GSAP ScrollTrigger path is dynamically loaded after first scroll; `prefers-reduced-motion` skips motion.
- CV: `/cv?lang=en` returns 200; print button invokes `window.print`; print CSS hides controls.
- Assets: `/favicon.ico`, `/icon.svg`, and `/opengraph-image` return 200.
- Production robots output remains `Disallow: /` while `NEXT_PUBLIC_SITE_URL` is unset.
- Playwright report: 0 test failures, 0 browser console errors, 0 failed/4xx/5xx responses.
- Axe Core WCAG 2.1 A/AA and WCAG 2.0 A/AA tags: 0 violations in Persian desktop, English desktop, and Persian mobile.

## Code and dependency checks

- `npm run lint`: pass.
- `npm run typecheck`: pass.
- `npm run build`: pass; all App Router routes compiled and generated.
- `npm audit`: 0 vulnerabilities (including development dependencies).
- Impeccable deterministic source detector: returned `[]` (no findings).
- Browser screenshot set: `.impeccable/review/` (desktop/mobile full-page and viewport, English desktop, 1920/1024/768/360 responsive samples).

## Lighthouse 13.6.0

Local run; mobile uses Lighthouse's simulated mobile/network/CPU conditions. Scores can vary by run and machine.

| Category | Persian mobile | English desktop |
|---|---:|---:|
| Performance | 97 | 100 |
| Accessibility | 100 | 100 |
| Best Practices | 100 | 100 |
| SEO (domain unset) | 63 | 63 |

| Metric | Persian mobile | English desktop |
|---|---:|---:|
| First Contentful Paint | 1.1 s | 0.3 s |
| Largest Contentful Paint | 1.1 s | 0.3 s |
| Speed Index | 2.8 s | 0.5 s |
| Total Blocking Time | 200 ms | 0 ms |
| Cumulative Layout Shift | 0 | 0 |

After the motion bundle was deferred until first scroll and fonts were self-hosted via Fontsource unicode-ranged WOFF2 subsets, the Lighthouse performance scores rose from 68 to 97 mobile and 99 to 100 desktop across the recorded iterations. The only failing SEO audit is crawlability: the site deliberately emits `noindex` and blocks robots until a real canonical origin is configured. A separate build using `NEXT_PUBLIC_SITE_URL=http://localhost:3000` scored 100 for SEO and had no failed SEO audits. That test build was then replaced by a clean no-domain build so the local preview does not publish an example or localhost canonical. Configure the actual public domain before release.

Lighthouse JSON evidence is stored in `.impeccable/review/lighthouse-mobile.json`, `.impeccable/review/lighthouse-desktop.json`, and `.impeccable/review/lighthouse-seo-configured.json`.

## Remaining release inputs / test limitations

- Real production domain, verified profile identity/title, contact URLs, employer relationship, dates, and approved project assets/claims are not yet supplied (see `CONTENT_GAPS.md`).
- No public-domain Lighthouse run, physical mobile-device test, or cross-browser engine run was available. Headless Chrome emulated viewports were used.
- Impeccable worker-based independent critique/audit could not start because CoS worker chats timed out at startup. Visual screenshot review, source detector, Playwright, and Axe checks were run directly.
