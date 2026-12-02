<!-- curated from stardust/dynamics/dynamic-features.generated-plan.md (104 rows, 2 pages) · 2026-11-16 · hands-off -->
# Dynamic features — www.amd.com replica (2 pages: /en.html, /en/solutions/ai.html)

Every row of the generated draft has a disposition here (rows merged by family; the draft keeps the
per-row evidence). Static recreation continues regardless. Hands-off: owner decisions ship the
interim tier and are named in § Decision batch; nothing is `decided-out` by assumption.

## Listings contract

No listings or index-fed bands on the two pages in scope (the carousels and tiles are authored
content captured as rendered). No `helix-query.yaml` needed.

## Features

| id | class | feature | disposition | target | reproducibility | status |
|---|---|---|---|---|---|---|
| chrome-menu, chrome-drawer | M | header mega menus (Solutions, Resources & Support, Shop) + mobile drawer | rebuild-native | block (header) | self | planned — header contract |
| m-modal-trigger-aria-haspopup-button-content | M | aria-haspopup modal trigger | rebuild-native | block | self | planned — interaction parity |
| cr-client-rendered-slot-* , cr-client-framework-vue, cr-…-glide | CR | client-rendered containers + Glide carousels | static-snapshot (settled DOM) | block | self | planned — carousels authored as blocks |
| v-video-youtube | V | YouTube embeds / AI hero background video | embed-passthrough | block | self | planned — media as URL |
| v-iframe-without-src-runtime-injected-embed | V | runtime-injected iframe | embed-passthrough | — | needs-human-capture | pending — tag-injected (chat / ads), not page content |
| ask-amd-chatbot (module candidate) | X | "Ask AMD" assistant launcher | owner-decision | widget | needs-backend | interim: launcher UI links to source |
| s-search-hosted-search-service | S | Coveo hosted search (header) | owner-decision (interim: submit to source search) | widget | needs-business-decision | interim |
| f-form-protection-captcha-antibot | F | reCAPTCHA (no form on the 2 pages) | not applicable on scope | — | needs-backend | recorded |
| x-sign-in-account-links, x-commerce-signals | X | sign-in / account / shop links | owner-decision (interim: links point to source hosts) | block (header) | needs-backend | interim |
| i18n-locale-variants | I18N | locale switcher (zh-cn, zh-tw, fr, de, ja) | owner-decision (interim: links to source locales) | block (header/footer) | needs-business-decision | interim |
| a-cms-app-settings-* | A | dataLayer / adobeDataLayer / CQ globals | static-snapshot (names kept for martech) | runtime | self | recorded in martech contract |
| d-first-party-data-file-* | D | AEM i18n dict, OneTrust config JSON | runtime (loaded by CMP, i18n not needed) | runtime | self | covered by martech contract |
| a-first-party-api-post-* | A | Akamai bot-manager sensor POST | not migrated (platform CDN function) | — | needs-business-decision | recorded |
| t-* (OneTrust, GTM, Marketo, ads pixels, session replay, GA/Ads, RUM) + 72 third-party hosts | T/A | consent + tag stack | embed-passthrough via martech contract, every part disabled | runtime (scripts/martech.js) | needs-business-decision | scaffolded off |

## Decision batch (owner)

1. Martech: turn on `consent.cmp` (OneTrust) and each GTM route in `stardust/martech-contract.json` (see `martech-handoff.md`).
2. Search: keep Coveo (needs its org/pipeline on the new host) or replace with index-backed search.
3. Ask AMD assistant, sign-in, cart: backend stays on AMD's existing hosts; confirm.
4. Locale trees: only `/en` pages are in this run's scope.

## Register

No inconsistency-register entries arise from dynamics (pure replica).

## Verification — rollout B2 (2026-11-17)

Fresh evidence: `dynamics-detect.mjs --from-state stardust/state.json --reach stardust/current`
(both pages 200, no bot wall) → 103 findings; `dynamics-plan.mjs --target-origin
https://main--55a26b6d--aemcoder.aem.page --migrated stardust/migrated --martech stardust/martech
--chrome` → 105 rows (self 17, owner batch 83, delivered 3, host-bound 4/4).

- New vs 2026-11-16: 4 rotating ad-tech sync hosts (turn.com, bidswitch.net, adform.net,
  liadm.com) and a re-keyed Akamai sensor POST; 3 ad hosts dropped out. All fall in existing
  families (`t-*` tag stack, `a-first-party-api-post-*`); no new disposition needed.
- Host-bound on the target (404, expected): Akamai sensor (not migrated), AEM i18n dict (not
  needed), OneTrust consent/template JSON (loaded by the CMP from download.amd.com when enabled).
- Migrated tree modules mapped: `modal` block = the `#dev-day-26` dialog behind the
  `m-modal-trigger-*` row; `video-hero` = `v-video-youtube`/hero video; carousels = `cr-*-glide`.
- Martech: OneTrust 202610.1.0 (domain script 17a54836-…) and googletagmanager.com re-observed
  live. The regenerated contract lost the CMP and both GTM routes (`stardust/martech` holds only
  headers/vendors evidence), so the 2026-11-16 curated contract + hand-off were restored; every
  part stays `enabled: false`. `martech-scaffold.mjs` → unchanged (no CMP · 0 routes enabled);
  `scripts/martech.js` is tracked and hooked (scripts.js loadConsent, consented.js loadTags).
- Nothing here blocks C-deliver: every row has a disposition; owner items ship interim tiers.
