# Dynamics parity check — https://main--55a26b6d--aemcoder.aem.live — 2026-11-17T04:01:00.246Z

Replayed 9 checks over 10 features · pass 9 · fail 0. Flows, not presence.

| feature | class | status | check | result | detail | third-party requests |
|---|---|---|---|---|---|---|
| header mega menus + mobile drawer | M | done | dom-count | PASS | 14 × header a.mega-tab (min 4) |  |
| header mega menus + mobile drawer | M | done | dom-count | PASS | 4 × header a.nav-link.top-level (min 3) |  |
| timed promotional dialog (#dev-day-26) | M | done | dom-count | PASS | 1 × .modal[aria-modal=true]:not([hidden]) (min 1) |  |
| carousels (hero, portfolio, news, story) | CR | done | dom-count | PASS | 4 × .hero-carousel [class*=slide] (min 2) |  |
| carousels (hero, portfolio, news, story) | CR | done | dom-count | PASS | 56 × .news-carousel [class*=card] (min 3) |  |
| carousels (hero, portfolio, news, story) | CR | done | dom-count | PASS | 39 × .story-carousel [class*=card] (min 3) |  |
| AI hero background video (autoplay, loop, muted) | V | done | video-plays | PASS | iframe/video: false · video playing (Δt 0.80s) |  |
| no uncaught exceptions | R | done | no-page-errors | PASS | none on 2 page(s) |  |
| martech: consent + tag routing | T | scaffolded-off | martech | PASS | no tag host requested (2 gated · 0 cross-site host(s) blocked) |  |

## Features without checks

- Coveo hosted search (S) — interim · owner: keep Coveo (org/pipeline on the new host) or replace with index-backed search; interim submits to the source search
- Ask AMD assistant launcher (X) — interim · owner: assistant backend stays on AMD hosts; confirm
- sign-in / account / cart links (X) — interim · owner: links point to source hosts; confirm
- locale switcher (I18N) — interim · owner: only /en in scope; locale links point to source locales
