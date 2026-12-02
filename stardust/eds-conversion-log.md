# EDS conversion log

- 2026-11-16T22:54:03Z — Publish decision: **publish** (made by the site owner for this run). Every delivered page,
  the redirects sheet and the chrome documents (nav, footer and locale variants) go live on the
  aem.live origin.

## /en — landing archetype en-html (archetype-landing, 2026-11-17)

Source: `stardust/prototypes/en-html-proposed.html`; DA doc `content/en.html` (generated verbatim from the
prototype DOM by `stardust/.work/rollout/landing/gen-content.mjs`, sanitised); media → `media/en/` (38 files,
captured JPG/PNG originals; the mobile hero art was AVIF-only and was transcoded to JPEG via Chromium).

| Section (prototype) | Block | Decode tier | Notes |
|---|---|---|---|
| heroShowcase | `hero-carousel` | template-slotted (lead) + reconstructive (cards, segmented on h3) | art row = desktop + mobile (<576px) pictures; h1 kept visually hidden as in source, h2 `<em>` = teal emphasis |
| bg-top: Why AMD | `why-cards` | template-slotted head + reconstructive cards (h3) | section art authored here, hoisted to the section (`.why-cards-bg`) so it spans logo-wall + portfolio |
| bg-top: Leading Businesses | `logo-wall` | template-slotted head + reconstructive logo rows | rAF marquee 0.5 px/frame, row 1 right / row 2 left, static under reduced motion; clones stripped (EW4) |
| bg-top: AI Portfolio | `portfolio-carousel` | template-slotted head + reconstructive slides (h3) | glide via `scripts/carousel.js` (bullets, arrows, swipe, 0.4 s); last card cloned (body emptied) to peek left <992px |
| slab-middle: Developer Central | `slab-banner` (new) | template-slotted | D1 🟡 justified: bespoke art-height slab with copy overlaid ≥1200px — not expressible as default content |
| bg-bottom: Latest News | `news-carousel` | template-slotted head + reconstructive cards (h5) | section art inside the block (bottom-aligned); card hit link = stripped presentational copy of the title link |

- Expressive display faces sit on inner spans of the authored h2/h3/p (presentation refinement; tag and
  data-prose-index untouched). CTA chevrons are CSS `::after` masks (decorative), not authored `:icon:` tokens.
- Round-trip: hero/slab/news exit 0 (EW 43/43). why-cards/logo-wall/portfolio share one prototype section
  (bg-top), which block-roundtrip assigns to a single block — each was run against `.bg-top` and the
  three miss-lists intersect to ∅ (every prototype item is matched by one of the three). EW 38/38.
- `stardust/eds-schema/en.json` is the section schema aligned to block order (bg-top split per block,
  footer menus dropped as foundation chrome); raw output kept as `en.raw.json`. qa-gate: 26 ok; header/footer
  h=0 on the static harness only (no /nav, /footer pipeline locally).
- Lint: `npm run lint` clean. delivery-lint 0 P0/P1 after internal hrefs went extensionless.

## /en/solutions/ai — program archetype (en-solutions-ai-html), 2026-11-17

Blocks: video-hero, anchor-bar, feature-cards (x4), story-carousel, resource-cards, modal (all new;
no boilerplate block reused — the challenge split is a no-card feature-cards instance, so `columns`
stays untouched). Metadata block in its own last section (first-section placement left an empty
eager section and stripped the hero in the harness). Section ids via section-metadata `id`.

| Section | Block | Decode tier |
|---|---|---|
| hero (video, breadcrumb, h1) | video-hero | template-slotted (posters, mp4 link, list, pre/h1/sub by role) |
| anchor bar | anchor-bar | template-slotted (label paragraph + link list) |
| challenge | feature-cards (split: no cards) | template-slotted (head + body + list beside image) |
| why AMD / development / get started | feature-cards | head template-slotted; cards reconstructive (segment on h4, icon / image / eyebrow buffered) |
| customer stories | story-carousel | head template-slotted; slides reconstructive (segment on h3, picture buffered), CTA by formatting |
| resources | resource-cards | head template-slotted; cards reconstructive (segment on linked h3) |
| DevDay modal | modal | template-slotted (art pictures, logo, h4, paragraphs, CTA) |

- davids-model-lint 🟡 D1 (anchor-bar, feature-cards, modal hold prose only): genuine bespoke
  components (sticky scroll-spy bar, fixed-parallax section with layout derived from content, timed
  dialog). 🟡 D3 (feature-cards rows 1 vs 2 cells): the figure row (two pictures) and the `stack`
  variant cell; declared `@variants card cell 2: stack`.
- Decorative fixed-parallax ground is CSS only (`/img/amd/4997850-aai-fade-background-2026.jpg`);
  every other image is DA media under `media/ai/`; hero mp4 rehosted via da-media-upload (root-relative).
- restoreAtDelivery: hero video muted loop (playing, pause control shown), stories Glide autoplay 9 s
  (starts on viewport mount, rests off-screen; pause/play toggle after bullets; hover-pause),
  DevDay modal opens ~2 s after DOMContentLoaded, dismissal remembered 7 days — probed on preview.
- Schema: stardust/eds-schema/en-solutions-ai.json (footer menu sections dropped — chrome).
- Lint: `npm run lint` clean on the program blocks.
- Gate (preview, after 3 fix rounds): 1440 pixel 4.3% / Δh 0, 360 7.42% / Δh 48, clip 0, content
  MISSING 0; residual = stories carousel phase vs live at probe time (HIDDEN 3-4 slide links, unit
  rows hidden) + picture-element box deltas in unit geometry (`<picture>` inline in its paragraph)
  + one-line wrap deltas in two cards at 360. Crop header/footer 0.13/0.02% (1440), 1.48/0.14% (360);
  chrome parity 0/0.
