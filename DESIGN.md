---
name: Strategic Noir — Personal Brand
description: Cinematic Persian-first editorial portfolio with restrained brass accents and typographic storytelling.
colors:
  primary: "#C5A46D"
  background: "#090A0C"
  surface: "#111317"
  elevated: "#191B20"
  text: "#F3F0E9"
  secondary-text: "#A5A6A5"
  muted: "#85878B"
  border: "rgba(255,255,255,0.12)"
typography:
  display:
    fontFamily: "Estedad, Vazirmatn, sans-serif"
    fontSize: "clamp(3.5rem, 10vw, 9rem)"
    fontWeight: 700
    lineHeight: 1.08
  body:
    fontFamily: "Estedad, Vazirmatn, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.8
  label:
    fontFamily: "Geist Mono, monospace"
    fontSize: "0.72rem"
    fontWeight: 500
    letterSpacing: "0.08em"
rounded:
  sm: "3px"
  md: "10px"
spacing:
  sm: "8px"
  md: "16px"
  lg: "32px"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.background}"
    rounded: "{rounded.sm}"
    padding: "14px 24px"
---

## Overview
Strategic Noir: a restrained dark editorial world that presents strategy and execution through narrative chapters. The hero typographic composition and brass orbital mark are the memorable first viewport; chapters vary in scale and quiet.

## Colors
Warm off-white main copy, softer gray supporting copy, and brass sparingly for focus, progress, labels, and key actions. Surfaces use tonal distinction and fine lines.

## Typography
Persian display/body use the self-hosted Estedad Variable with Vazirmatn fallback; English uses self-hosted Geist Variable. Geist Mono Variable is reserved for compact metadata. Display type is large, compact, and confident. Persian copy retains natural shaping; avoid tracking on Persian scripts. Fontsource packages provide unicode-ranged WOFF2 subsets, so the browser fetches the needed script from the same origin.

## Layout
Editorial asymmetry on a 12-column desktop grid with generous gutters and section breathing room. Mobile reflows complex scenes into vertical reading order. Content width is limited for comfortable prose.

## Elevation & Depth
Tonal surfaces, precise borders, restrained offset shadow. Bespoke CSS orbital ring/line motif animates in the hero without heavy WebGL.

## Shapes
Mostly square editorial geometry. Small 3–10px radius only for controls and bounded media; no card-grid scaffold.

## Components
Compact editorial navigation. Project chapters use large split compositions, real content, status, deliverables, and typographic diagrams. Controls expose visible focus and touch targets.

## Do's and Don'ts
- Use intentional, varied chapter compositions and strong type.
- Make copy visible without animation and respect reduced motion.
- Use real facts and distinguish ongoing from recurring work.
- Avoid fabricated statistics, testimonials, stock images, gradient text, ornamental glass, or decorative icon grids.
