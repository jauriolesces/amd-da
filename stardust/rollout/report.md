# Rollout report — www.amd.com → aem-eds (2026-11-17)

```
rollout — https://www.amd.com/ → aem-eds
==================================================
Pages       2 total · 2 verified · 0 deployed · 0 pending · 0 content-pending · 0 stale
Templates   2 (landing 1/1 · program 1/1)
Blocks      13 total (11 module + 2 chrome) · 13 converted · 0 pending
Quality     health 100/100 · open P1 0 / P2 0 / P3 0 (1 P2 fixed: JSON-LD; 1 source-parity informational)
Pixel table prototypes 1440 2/2 pixel PASS (1 strict + 1 units residual) · 360 2/2 pixel PASS (units residuals)
            deployed 1440 2/2 PASS (1 strict + 1 documented override) · 360 2/2 PASS (2 documented overrides)
            (pixel-only 2/2 both widths) — stardust/replica/gates/{prototypes,all}-{1440,360}/summary.md
To deliver  none
Content     0 pages awaiting content track
```

Published-origin numbers: en-html 1440 3.58% Δ2 · 360 4.42% Δ3; en-solutions-ai-html 1440 4.30% Δ0 · 360 7.42% Δ48;
clip 0; content MISSING 0. Overrides (stardust/replica/gates/all-<w>/overrides.json): story-carousel autoplay
desync (content-presence) and repeated-unit residuals (U+00A0 normalised by the pipeline, carousel card geometry).

Live: https://main--55a26b6d--aemcoder.aem.live/en · https://main--55a26b6d--aemcoder.aem.live/en/solutions/ai
Redirects sheet published (`/`, `/index.html`, `/en.html` → `/en`; `/en/solutions/ai.html` → `/en/solutions/ai`).
Served sitemap 2 = assembled 2. Links: 0 localizable left; 215 targets outside the 2-page plan stay on www.amd.com.

## What's missing

Nothing in scope. Owner decisions (interim tiers ship, see stardust/dynamic-features.md § Decision batch):
martech parts enable (all disabled), Coveo search, Ask AMD assistant, sign-in/cart, locale trees.

## Dynamic parity (stardust/qa/dynamics-report.md, replayed on aem.live)

| feature | class | pages | status | owner decision | check |
|---|---|---|---|---|---|
| header mega menus + drawer | M | 2 | done | — | dom-count PASS |
| timed promotional dialog | M | 1 | done | — | dom-count PASS |
| carousels (hero, portfolio, news, story) | CR | 2 | done | — | dom-count ×3 PASS |
| AI hero background video | V | 1 | done | — | video-plays PASS (Δt 0.80 s) |
| no uncaught exceptions | R | 2 | done | — | no-page-errors PASS |
| consent + tag routing | T | 2 | scaffolded-awaiting-owner | enable OneTrust + GTM routes | martech gate PASS (nothing loads) |
| Coveo search | S | 2 | interim | keep Coveo or index search | — |
| Ask AMD assistant | X | 2 | interim | confirm backend on AMD hosts | — |
| sign-in / cart | X | 2 | interim | confirm | — |
| locale switcher | I18N | 2 | interim | locale trees out of scope | — |
