# Strategic Noir — Art-direction audit & refinement notes

## Audit scope

Reviewed the current Next.js implementation, its content and animation files, responsive rules, the installed UI UX Pro Max design guidance, and the live local page with Chromium. The Unslop skill was installed into the Codex user skill directory. Its contract is specifically about prose diagnosis and preservation; it is not a visual-design skill and explicitly declines non-English prose, so it was not used as a false claim of Persian copy or UI auditing. Visual review used UI UX Pro Max and the site's own design direction.

## Main findings and changes

- The gallery had scroll parallax and pointer movement, but no explicit affordance or interactive viewing state. Each frame is now an accessible button that opens a native modal lightbox with a large contained image, caption, previous/next controls, Escape dismissal, and keyboard arrow navigation.
- Added layered hover response: restrained perspective tilt, image depth, brighter image treatment, caption reveal, and an “open study” hint. Touch and reduced-motion behavior are deliberately simplified.
- The lightbox preserves the page's native vertical scroll. It does not create a second scrolling container or hijack the page.
- Fixed the RTL numeric index presentation so `01 / 05` remains in logical order.
- Extended QA to exercise lightbox selection, next-image navigation, and Escape closing. Replaced brittle Persian accessible-name matching in the existing mobile-menu QA selectors with stable selectors; this keeps tests robust across console encodings while retaining the assertions.

## 21st.dev research

Configured the official 21st MCP at `https://21st.dev/api/mcp` in the user's Codex config and completed its OAuth sign-in. Installed its Codex skill pack (CLI use, AI, registry, design sync, UI build/explore/review, video). The MCP is enabled in Codex; it is separate from the MCP tools available directly in this ChatGPT session.

Component searches surfaced a few candidates, including a “3D Parallax Unfurling Gallery” and an “Immersive Scroll Gallery.” One code retrieval was inspected. Its implementation creates a dedicated `overflow-y-auto` nested scroll wrapper, duplicates remote Unsplash image columns, and relies on Framer Motion. That approach was rejected for this page because it risks the exact native-scroll/blank-gallery behavior reported earlier, injects uncurated imagery, and conflicts with the existing GSAP architecture. The current gallery borrows only the layered-depth idea, implemented in the existing stack. The free account retrieval quota was reached during inspection; no further component code was imported.

## Still needed for a truly bespoke visual portfolio

- Replace mood/reference gallery photography with approved, authentic brand, campaign, catalog, and content-production assets. Current images are architectural mood references, not claimed project deliverables.
- Supply Hورا brand film stills, catalog spreads, approved Instagram architecture examples, and anonymized campaign/content artifacts.
- Supply an approved portrait, real contact links, official title/employer/date information, and any approved CV PDF.
- Supply verified outcomes only if they can be published. No metrics, clients, awards, or testimonials were invented.

## Validation record

Final checks after the gallery refinements:

- `npm run typecheck` — passed.
- `npm run lint` — passed.
- `npm run build` — passed (Next.js 16.4.4 production build; routes generated successfully).
- `npm run qa` — passed across 1920, 1440, 1024, 768, 390, and 360px in Persian RTL and English LTR; gallery image decoding, lightbox selection/next/Escape, mobile/tablet navigation, reduced-motion checks, print CV, and route/assets checks all passed.
- axe WCAG 2.1 A/AA scan — zero violations in tested Persian desktop, English desktop, and Persian mobile configurations; no page errors or console errors. Two image requests were reported as `ERR_ABORTED` during navigation/reload, not HTTP failures.

Screenshots created during review are diagnostic artifacts in `docs/` and are not production assets.
