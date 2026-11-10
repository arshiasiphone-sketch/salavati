# Design research and pattern adaptation

## Project direction

The explicit creative brief establishes **Strategic Noir** as the chosen art direction: dark editorial composition, oversized bilingual typography, asymmetry, brass accent, and purposeful scroll narrative. UI UX Pro Max was searched for dark editorial portfolio patterns, Persian/RTL typography, GSAP scroll reveals, and reduced-motion UX. Its persisted baseline is at `design-system/personalbrand/MASTER.md`; its generic light/brutalist palette and Caveat/Quicksand font pairing were deliberately superseded by the user-pinned art direction in `DESIGN.md`.

## Three motion/design directions reviewed

| Pattern direction | Adaptation in this implementation | Suitability | Performance / RTL / mobile notes |
|---|---|---|
| Kinetic editorial hero typography | Two-step typographic entrance plus brass orbital geometry, no character splitting | Strong first-impression signal while immediately stating professional positioning | Entrance uses opacity and transform; text stays server-rendered and readable without motion. Persian text is not letter-spaced or character-split. Mobile stacks copy then artwork. |
| Scroll chapter narrative and reveal | Varied project compositions, in-view reveal, reading progress rail, and process path tied to scroll | Supports visitors understanding projects and responsibilities in sequence, without scroll hijacking | ScrollTrigger scoped via GSAP context cleanup. Scrub applies to one SVG path; no pinned panels. Mobile has vertical flow and reduced-motion disables animation. |
| Dimensional / shader-driven hero | Chosen lighter translation: original SVG orbital geometry with a slow rotation; heavier WebGL/Three.js and GPU shader background considered but not adopted | Dimensional mark communicates system thinking while keeping the hero purposeful and brand-consistent | SVG is crisp and low-cost; avoids a large WebGL bundle. Rotation is omitted under reduced motion. Scrolltide's public catalog lists 3D sites and shaders as pattern families, but exact demos were not retrieved in this session. |

## Scrolltide research access

The public Scrolltide website (`https://www.scrolltide.co/`) describes a 35-template library of scroll-driven sections, hero patterns, portfolios, and 3D scenes. The visible featured hero catalog at the time of review included Mirage, Helix, Verdant, Brimstone, and Cinder. The connected tools did not expose the Scrolltide MCP endpoint, authenticated library search, or rebuild-prompt retrieval. Those are catalog references only; their motion details were not independently inspected and no source code was copied.

## 21st.dev component search and code retrieval

The CLI login was completed (account reports `arshiasiphone`; no API key was written into the project). The account is Free with two component retrievals/day; the quota was checked before retrieving two actual code implementations.

Search result set included [Hero Scroll Video Pin Reveal](https://21st.dev/@ajith66310/components/hero-scroll-video-pin-reveal), [Landing scroll animation](https://21st.dev/@ajith66310/components/work-page-hero), [Portfolio Hero](https://21st.dev/@waleedkibhen/components/portfolio-hero), [Hero Carousel](https://21st.dev/@crafterui/components/hero-carousel), and [Scroll animated timeline](https://21st.dev/@ibrandify/components/scroll-timeline). Actual code was retrieved and inspected for Hero Scroll Video Pin Reveal and Scroll animated timeline.

**Adaptation decision:** neither code drop was copied. The hero pin reveal requires an external autoplay video/badge, dynamically adds Lenis, pins the scene on all three screen classes, manipulates global body styles, and kills every global ScrollTrigger during cleanup. It conflicts with the supplied media-less hero and reduced-motion/native-scroll requirements. The timeline code uses a raw window scroll handler with React state updates on every scroll frame, left-only positioning, generic rounded cards, and demo milestone dates/claims. The portfolio instead uses a custom SVG path and scoped GSAP context. This is an intentional review-and-reject based on concrete implementation quality and project fit, rather than blind installation.

The CLI printed the Codex MCP configuration and its documented endpoint is `https://21st.dev/api/mcp`; the actual 21st.dev MCP server was not present in the connected tool list. Search and code retrieval were verified through its authenticated CLI interface.

## Quality reference

GSAP's official ScrollTrigger docs describe trigger-based and scrub-linked animation, native scrolling without scroll-jacking, and React cleanup through `gsap.context().revert()`. The implementation uses scoped context cleanup and avoids pinned scenes. See [ScrollTrigger](https://gsap.com/docs/v3/Plugins/ScrollTrigger/) and [gsap.context](https://gsap.com/docs/v3/GSAP/gsap.context%28%29/).
