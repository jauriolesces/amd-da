<!-- stardust:provenance
  writtenBy: stardust:extract
  writtenAt: 2026-11-16T22:18:08Z
  readArtifacts:
    - stardust/current/_computed-styles.json
    - stardust/current/_brand-extraction.json
    - stardust/current/pages/en-html.json
    - stardust/current/pages/en-solutions-ai-html.json
  synthesizedInputs: []
  stardustVersion: 0.39.4
-->
---
name: AMD (current state)
description: Dark, teal-accented enterprise AI marketing system of www.amd.com
colors:
  black: "#000000"
  surface-ink: "#111112"
  surface-card: "#1a1a1bcc"
  border-ink: "#27282b"
  white: "#ffffff"
  text-soft: "#f8f9fa"
  text-muted: "#9d9fa2"
  teal: "#00c2de"
  teal-deep: "#008094"
  link-blue: "#2899ff"
  link-blue-light-bg: "#0051c6"
  gray-400: "#adb5bd"
  gray-600: "#6c757d"
typography:
  display-hero:
    fontFamily: "Klavika, arial, sans-serif"
    fontSize: "54.4px"
    fontWeight: 600
    lineHeight: "56px"
  display-h1:
    fontFamily: "Klavika, arial, sans-serif"
    fontSize: "41.6px"
    fontWeight: 500
    lineHeight: "44.8px"
  heading-section:
    fontFamily: "\"Open Sans\", arial, sans-serif"
    fontSize: "27.8px"
    fontWeight: 700
  heading-card:
    fontFamily: "\"Open Sans\", arial, sans-serif"
    fontSize: "22.15px"
    fontWeight: 700
  heading-small:
    fontFamily: "\"Open Sans\", arial, sans-serif"
    fontSize: "16px"
    fontWeight: 600
  body:
    fontFamily: "\"Open Sans\", arial, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: "24px"
  button:
    fontFamily: "\"Open Sans\", arial, sans-serif"
    fontSize: "16px"
    fontWeight: 600
rounded:
  xs: "2px"
  sm: "4px"
  md: "5px"
  lg: "12px"
  pill: "999px"
  circle: "50%"
spacing:
  button-y: "16px"
  button-x: "34px"
  nav-y: "26px"
  nav-x: "36.24px"
components:
  button-outline-teal:
    backgroundColor: "transparent"
    textColor: "{colors.white}"
    typography: "{typography.button}"
    rounded: "{rounded.xs}"
    padding: "16px 34px"
  top-nav:
    backgroundColor: "{colors.black}"
    textColor: "{colors.white}"
    height: "86px"
    padding: "26px 36.24px"
  card-dark:
    backgroundColor: "{colors.surface-card}"
    textColor: "{colors.text-soft}"
    rounded: "{rounded.lg}"
---

## Overview

AMD's current site is an all-black canvas. Teal (#00c2de) is the single accent — eyebrow labels, CTA outlines, highlighted words in headings ("Advancing AI", "AI Everywhere"). Imagery is abstract teal/cyan light-streak waves and product renders. Corporate, technical, confident. Built on AEM + Bootstrap 5; Bootstrap's default `--bs-primary #0d6efd` is defined but not the visual primary.

## Colors

Black #000 page ground (largest background area), #111112 / rgba(26,26,27,.8) card and band surfaces, white headings, #f8f9fa / #9d9fa2 body copy, teal #00c2de accent, link blue #2899ff for inline "Learn More" links, #0051c6 on light (accessibility statement link). Source: `_computed-styles.json#aggregate.colors`.

## Typography

Open Sans (400/500/600/700, self-hosted woff2, OFL) for body and almost all headings; Klavika (500/700, commercial) only for hero display headings (54.4px/600 home, 41.6px/500 AI h1). Section h2 27.8px/700, card heads 22.15px/700, small heads 16px/600. Scale is ad-hoc (no constant ratio). Font Awesome 6 Sharp Solid (Pro) is the icon font; FA Brands for social icons.

## Layout

Content cap 1600px (module tier, `max-width`, consistent on both pages); shell fluid. Bootstrap grid breakpoints 576/768/992/1200/1400; 768 and 1200 carry most rules. Sections stack: eyebrow → centered heading → intro → 3-up cards → centered CTA. /solutions/ai uses anchor-tab sub-nav and fixed-parallax section backgrounds.

## Elevation & Depth

Mostly flat on black. Shadow `rgba(0,0,0,.24) 0 2px 6px` on the nav bar and cards; `rgba(0,0,0,.1) 0 8px 16px` on carousel arrows. Depth comes from imagery and dark gradients (`linear-gradient(90deg, rgba(0,0,0,.9) 2%, transparent 54%)` over hero images).

## Shapes

12px radius on cards (dominant by count and area); 2px on buttons and carousel arrows; 4px/5px on small controls; 50% on pagination dots.

## Components

Header (black, 86px, mega menus), hero (heroShowcase with 3 news tiles / heroExpressive with breadcrumb + background video), section intro, 3-up feature cards, teaser carousel with arrows + dots, logo wall, resource tiles, footer (newsletter CTA, social, 5 link columns, legal row), Ask AMD chatbot launcher.

## Do's and Don'ts

- Do keep the black ground and single teal accent.
- Do use teal-outline rectangular CTAs (2px radius).
- Don't introduce light surfaces or rounded pill buttons — not present on the source.
