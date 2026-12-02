<!-- stardust:provenance
  writtenBy: stardust:extract
  writtenAt: 2026-11-16T22:17:36Z
  readArtifacts:
    - stardust/current/pages/en-html.json
    - stardust/current/pages/en-solutions-ai-html.json
    - stardust/current/_brand-extraction.json
  synthesizedInputs: []
  stardustVersion: 0.39.4
-->
# Product

<!-- impeccable:product-schema 1 -->

## Platform

web — www.amd.com, an Adobe Experience Manager (AEM Sites, clientlibs + experience fragments) marketing site on a Bootstrap 5 base.

## Users

_provenance: inferred — basis: navigation (Products / Solutions / Resources & Support / Shop) and page copy.
Enterprise IT and data-center buyers evaluating AI infrastructure, developers (Developer Central, ROCm, AI Developer Program), partners, investors and press (Newsroom, Investors), and consumers routed to Shop / gaming.

## Product Purpose

Corporate home of AMD: positions AMD as the end-to-end AI compute partner ("Your Trusted Partner for Advancing AI") and routes visitors to products, solutions, developer resources, news and the shop. The AI Solutions page ("AI Solutions Start with AMD") argues the case for AMD AI infrastructure from cloud to edge to AI PCs.

## Positioning

"AMD delivers leadership high-performance and adaptive computing solutions" — broadest AI portfolio (CPU, GPU, DPU, FPGA, AI PCs), open ecosystem (ROCm, open standards), proven leadership and TCO/efficiency ("More AI for Every Watt – and Every Dollar").

## Capabilities and Constraints

- Mega-menu header (Products, Solutions, Resources & Support, Shop) plus language selector, search, cart/account (AEM experience fragment).
- Ask AMD AI chatbot widget and feedback widget on every page; UserWay accessibility widget; OneTrust consent.
- Teaser carousels (news, portfolio, case studies), hero background video on /solutions/ai, fixed-parallax section backdrops.
- Akamai bot management on the origin (sensor endpoint observed; no challenge served to this run).

## Brand Commitments

- Register: **brand** (marketing / corporate landing).
- Personality observed: confident, technical, enterprise; dark "night-sky" canvas with teal light-streak imagery.
- Anti-references observed: no light/pastel surfaces, no rounded pill CTAs, no playful illustration.

## Evidence on Hand

- stardust/current/pages/en-html.{json,html}, stardust/current/pages/en-solutions-ai-html.{json,html}
- stardust/current/assets/screenshots/*.png, assets/logo.svg, assets/favicon.ico, assets/fonts/ (13 files)
- stardust/current/_computed-styles.json (1440 + 360), _brand-extraction.json, _crawl-log.json
- stardust/chrome/header-contract.json (header behaviour contract)

## Product Principles

_provenance: inferred — basis: repeated section structure across both pages.
1. Lead with AI leadership, then prove it (eyebrow → claim → three proof cards → CTA).
2. Show the ecosystem (customer logo wall, case-study carousels, partner stories).
3. Always route to depth (Learn More / View Case Study / Developer Central).

## Accessibility & Inclusion

Skip-to-main link and UserWay overlay present; 15 of 78 images have empty alt (decorative backgrounds mostly). Muted body text #9d9fa2 on #000 ≈ 7.9:1 contrast.
