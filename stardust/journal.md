## Extract — amd.com, 2 pages, --prep --dynamics (2026-11-16)

- Scope: caller-scoped `--pages` https://www.amd.com/en.html, https://www.amd.com/en/solutions/ai.html (no discovery, no --all). Scripts copied to stardust/scripts/extract/.
- Crawl (crawl.mjs, real Chrome headless, concurrency 2): both pages HTTP 200, no bot wall. First pass (wait medium) baked the OneTrust banner (and an "AI DevDay World Tour" promo modal on /solutions/ai) into the screenshots: crawl.mjs dismisses at domcontentloaded, before OneTrust injects. style-census accepted consent via `#onetrust-accept-btn-handler` (shared storageState); recapture at wait slow is clean. Vision check: both `recaptured`.
- Census 1440 + 360 → _computed-styles.json. Fonts: Open Sans 400–700 (OFL), Klavika 500/700/700i (commercial), Font Awesome 6 Sharp Solid (Pro, commercial), FA Brands (free) → assets/fonts/ (13 files). Logo SVG + favicon.ico fetched (crawl.mjs favicon probe missed the `<link rel=icon>`).
- Cap-probe: content cap 1600px (module, max-width), shell fluid, probe 2560, consistent on both pages. Source layout breakpoints Bootstrap 576/768/992/1200/1400.
- Types: en-html landing, en-solutions-ai-html program. 8 module candidates in DESIGN.json extensions.modules.
- Header contract (chrome-explore 1440,360): partial — TRUNCATED at request-budget at both widths (page load ≈ 80 requests, cache disabled); 4 hover mega menus at 1440, 1 drawer at 360. A third run (--root header.common-header, budget 6000) hit `ERR_HTTP2_PROTOCOL_ERROR` (Akamai) mid-360 after ~30 reloads and wrote nothing; not retried. Plain fetch still 200 afterwards.
- No locale root captured → captureGaps empty.

## Preserve direction — verbatim promotion, empty register, dynamics triaged (2026-11-16)

- Promoted current/PRODUCT.md, DESIGN.md, DESIGN.json verbatim to the root; DESIGN.json added to .hlxignore.
- direction.md written (preserve mode, hands-off). Register empty — pure replica.
- Dynamics: detect on both pages (104 findings), plan drafted with --martech --chrome, curated into
  dynamic-features.md / -plan.md (every row disposed; owner decisions named, none decided-out).
- Martech: spec-martech's server-HTML probe missed the CMP and GTM (loaded by the source's own JS);
  OneTrust (self-hosted stub, domain script id) and GTM-58DFX4Z / GTM-WQZXB59 added from the rendered DOM,
  all disabled. martech-scaffold wrote scripts/martech.js (no CMP, 0 routes enabled).
- Publish decision recorded in eds-conversion-log.md.

## Recreate — en-html (landing archetype, https://www.amd.com/en.html) (2026-11-16)

Prototype `stardust/prototypes/en-html-proposed.html` + `canon.css` (shared: tokens, fonts, base, text/button/divider primitives, header, footer, icons, menu open states) + `en-html.css` (hero showcase, why cards, logo wall, AI-portfolio carousel, developer slab, latest news) + `en-html.js` (marquee, drawer/menus, footer accordion, glide steps). Content verbatim from `current/pages/en-html.json` / rendered DOM (mega menu, news, portfolio, footer generated as clean markup from the capture); values lifted from the live clientlibs (`css-rules.mjs`) and per-element computed styles at 1440/360; assets are the page's own renditions (harvested avif/webp), local only.

Content root (`--main`): `.root-flex-wrapper>.cmp-container>.cmp-container__content>.aem-Grid>.container-parsys:not(.content-wrapper),.content-wrapper` (hero parsys + content wrapper; prototype adopts the same wrapper chain). cap-probe ran with `--main .content-wrapper`.

| width | pixel | Δh | content-diff | visual-diff | clip | overflow | chrome hdr/ftr | iterations |
|---|---|---|---|---|---|---|---|---|
| 1440 | 3.56% | 2px | 0 🔴 · 0 nothing-lost (iter3, exit 0) | 2 justified (font substitution, sr-only h1) | 0 | none | 0.13% / 0.19% | 3 |
| 360 | 4.29% | 2px | 0 🔴 · 0 nothing-lost after acceptance (iter3 had 1 UserWay-anchor 🔴, accepted) | 2 justified | 0 | none | 1.49% / 0.97% | 3 |

cap-probe: PASS at 2560 (content cap 1600 = 1600, 3 modules). units.json: why-card required PASS; hero/portfolio/news card families PASS at 1440, advisory at 360 (off-canvas carousel units clipped on both sides).

Font substitutions: Klavika (licensed) NOT shipped — stack `Klavika, "Encode Sans Semi Condensed", arial` (ESSC 500 for Medium, 600 for Bold; measured within ~1% width of Klavika on the lifted headings; taller ascent shifts baselines). Open Sans self-hosted from the captured woff2. Font Awesome 6 Sharp (Pro) + Brands replaced by hand-drawn SVG icons (`assets/icons/*.svg`, CSS masks) — hand-drawn, not harvested (no live vectors exist: the site draws them from the Pro font).

Residuals: logo marquee offset (nondeterministic, ~12.7% of its band, permanent); hero copy glyph/baseline differences from the substitute face (2.2% @1440, 7.0% @360 band); footer subscribe label wraps one word later at 360 (cause not found); 360 header fixes (hamburger bars, globe, xmark acceptance) landed after the 3-iteration cap and were verified only against the cached live capture.

accepted.json (44): portfolio Glide loop clones (live renders 10 text-bearing clones; replica clones are presentational) and UserWay-injected aria-labels/icon anchors — hands-off decisions, owner should confirm. Motion: hero-card hover, glide steps, nav underline, drawer collapse implemented; header scroll-morph, mega-menu click and framework state classes dead on live.

For the next archetype (AI solutions): import `canon.css` first; it carries header/footer/text/button/divider/icon primitives and the `.amd-bs5.background-black` page shell. Re-verify the chrome crop against the NEW page's live header/footer first. Reuse `accepted.json` patterns only after checking the new page's own clones/labels.

## Recreate — en-solutions-ai-html (program archetype, https://www.amd.com/en/solutions/ai.html) (2026-11-16)

Prototype `stardust/prototypes/en-solutions-ai-html-proposed.html` + `canon.css` (shared, imported first) + `en-solutions-ai-html.css` (heroExpressive over background video, sticky anchor bar, fixed-parallax sections, impact headings, feature cards, animatedHotspots figure, stories carousel, resource teasers, DevDay modal) + `canon.js` (header drawer/menus, footer accordion, Glide steps — factored out of `en-html.js`, which now keeps only the logo marquee) + `en-solutions-ai-html.js` (video, anchor bar, card click, carousel mount fade, modal). Header and footer markup reused verbatim from the gated en-html prototype (same experience fragments on live). Content verbatim from `current/pages/en-solutions-ai-html.json` / rendered DOM (incl. the source's non-breaking spaces, which decide two wraps); values lifted from the live clientlibs (`css-rules.mjs`) and per-element computed styles (`measure.mjs`, `stardust/replica/measure-ai/`); assets are the page's own renditions (jpg/png harvested to `assets/img/`); the hero video is referenced at its source URL (dynamics triage: media as URL).

Content root (`--main`): same as landing — `.root-flex-wrapper>.cmp-container>.cmp-container__content>.aem-Grid>.container-parsys:not(.content-wrapper),.content-wrapper` (hero container-parsys + content wrapper). cap-probe ran with `--main .content-wrapper`.

| width | pixel | Δh | content-diff | visual-diff | clip | overflow | chrome hdr/ftr | iterations |
|---|---|---|---|---|---|---|---|---|
| 1440 | 4.25% | 0px | 0 🔴 · 0 nothing-lost (87 accepted) | 2 justified (font substitution, imagery gap = loop clones/hidden sources) | 0 | none | 0.13% / 0.02% | 3 |
| 360 | 2.13% | 0px | 0 🔴 · 0 nothing-lost (51 accepted) | 2 justified | 0 | none | 1.48% / 0.12% | 3 |

Rounds: iter1 1440 4.27% Δ0 (42 🔴 — clone duplicates, unlabeled anchor/toggle icons), 360 10.29% Δ−287 (animatedHotspots renders its mobile template — static `mi400-series-og.jpg` — below 992 px, not the sprite; measure.mjs had shown the sprite because it loads at 1440 then resizes); iter2 4.26% / 2.19%; iter3 4.26% / 2.15% (footer subscribe wrap fixed: source `.button a { text-wrap: pretty }`, back-ported to canon); final `--full` 4.25% / 2.13%, gate.sh exit 0 both widths. cap-probe: PASS at 2560 (content cap 1600 = 1600, 4/4 rows; build probed with the DevDay modal open, sections row advisory). units.json: ai-why-card, ai-deploy-card, ai-ebook-card, ai-resource-card required — 0 off at both widths; ai-story-card advisory (autoplay + off-canvas units).

Residuals (permanent, flagged for user): hero band 24.6% @1440 / 19.0% @360 — background-video frame at capture differs per run (copy, gradient, breadcrumb, pause control match); stories band 20.3% @1440 / 15.1% @360 — live Glide autoplay (9 s) has advanced one slide before the stitched capture reaches it, the replica captures slide 1. The animatedHotspots mobile/desktop switch is placed at 992 px (live decides in script at load; only 360 and 1440 observed).

Fonts: as landing — Klavika (licensed) not shipped, stack `Klavika, "Encode Sans Semi Condensed", arial`; Open Sans self-hosted. Font Awesome Pro glyphs → hand-drawn SVG masks; new: house, chevron-down/up, cloud, cloud-plus, server, earth-europe, user-robot, laptop, pause, play.

Motion (observed → implemented): hero video muted loop started from data-src + pause control; anchor-bar scroll-spy underline (.active) and < 1200 px "On this page" drop-down; stories carousel arrows/bullets, autoplay 9 s with pause toggle, slide-active class, mount fade when it enters the viewport; teaser card border-color .2 s on hover/focus; DevDay modal on delay (~2 s after DCL, measured once on live) with 7-day dismissal. Dead: header scroll-morph, Glide/Bootstrap framework classes, hover probes without a measured diff. motion-compare: parity on every implemented transition; remaining MISSING lines are framework classes, a loop-wrap false negative on the video and the 360 autoplay advance outside the sampler's window (verified separately).

Canon changes (back-ported, en-html re-checked 3.59% Δ2 @1440 / 4.28% Δ2 @360 vs 3.56% / 4.29% gated): chatbot launcher moved from en-html.css into canon.css, new icon masks, button labels `text-wrap: pretty`; chrome JS factored into `canon.js` (+ autoplay, slide-active). Back-port candidates left page-local: teaser/story card module, `.btn-teal-border .icon` 0.625em × 1em sizing (8.75 × 14 at 360 on live).

accepted.json (+24, owner should confirm): stories Glide loop-clone duplicates (title CTAs, "Learn More"/"View Case Study" CTAs + icons, bodies, "Slide n of 6"), UserWay-injected "Empty heading" sr-only text, and the hero video pause button carrying an aria-label the source lacks. Note the text-match is global (no page scope): "Learn More" / "View Case Study" CTA acceptances also apply to other pages' `.content-wrapper`.

Prototype table (`gate-all --stage prototype`): 1440 — en-solutions-ai-html 2.83% Δ0, en-html 3.62% Δ2; 360 — 1.47% Δ0, 4.44% Δ2. Pixel and height PASS for both archetypes; the units column FAILs both because gate-all counts the advisory (`required: false`) carousel families (en-html 360 hidden 19, AI off/hidden/missing from ai-story-card), contrary to gate doc § gate-all ("others are advisory rows") — script behaviour, not a prototype regression.

## A-inventory — 2 pages in coverage, 2 templates, DA coordinates filled (2026-11-17)

- No `stardust/migrated/` existed: rendered both archetypes with `migrate.mjs render --all` (branch A)
  from derived sources `stardust/.work/migrate/src/<slug>.html` (gated prototypes untouched; the
  copy only adds a `<main>` around hero-parsys + content-wrapper and `data-module` ids on composite
  sections, via `stardust/.work/migrate/probes/main-modules.mjs`). Out-of-scope amd.com links stay
  "broken" in the page map by design (only 2 pages in scope).
- `inventory.mjs --site-url https://www.amd.com/ --state stardust/state.json`: 2 pages
  (en-html → /en, en-solutions-ai-html → /en/solutions/ai), 2 templates, 0 content-pending.
- `rollout.json` site: da.org=aemcoder, da.site=55a26b6d, da.ref=main,
  liveHost=main--55a26b6d--aemcoder.aem.live (matches git remote aemcoder/55a26b6d).

## B-block — 13 distinct blocks (11 module + 2 chrome), every module converts once (2026-11-17)

- Chrome ids `header`/`footer` added to both sidecars (`migrate.mjs modules`), inventory re-run
  (idempotent, site config kept), then `blocks.mjs` → 13 distinct, 15 instances; `plan.mjs` →
  plan.json, 2 representatives, no reuse between the two templates (zero shared modules).
- en-html converts: hero-carousel, why-cards, logo-wall, portfolio-carousel, news-carousel.
- en-solutions-ai-html converts: video-hero, anchor-bar, feature-cards (3 card-row variants:
  --3 icon, --md2/--3, --md2 image), story-carousel, resource-cards, modal (#dev-day-26).
- Fragments: header, footer (site-wide /nav + /footer docs; C0 foundation).
- Existing repo blocks are boilerplate (initial commit): header/footer are the chrome targets and
  must be rewritten in C0; fragment is needed (nav/footer loading, modal content); widget unused (no
  widgets[]); hero (empty JS), cards, columns map to no AMD section — the AMD sections carry
  gated per-section CSS, so each becomes its own block, not a variant of a boilerplate block.

## B2-dynamic — inventory verified against fresh evidence, martech kept disabled (2026-11-17)

- dynamics-detect (fresh, 2 pages 200) → 103 findings; dynamics-plan (--target-origin preview
  host, --migrated, --martech, --chrome) → 105 rows; deltas are rotating ad-tech hosts and a
  re-keyed Akamai sensor POST, all inside existing families (see dynamic-features.md § Verification).
- dynamics-plan --martech regressed the contract (cmp null, 0 routes) from thin stardust/martech
  evidence; restored the curated contract + handoff (OneTrust + 2 GTM routes, all disabled).
  Follow-up for the owner: capture spec-martech evidence before re-running --martech.
- martech-scaffold: unchanged; scripts/martech.js tracked, ships with deploy. No C-deliver blocker.

## C-deliver — 2/2 pages delivered, gated and published; unit ledger closed (2026-11-17)

- Units done: foundation, archetype-landing, cluster-landing (no siblings in scope), archetype-program,
  cluster-program (no siblings in scope), gate-all, final.
- C-final: `foundation-freeze.mjs check` unchanged (24 files); the 3 queued foundation requests were applied
  once (bda1a8b open-sans-fallback local faces, 97e62f2 header open transitions) and the archetypes re-gated.
- gate-all (published origin): en-html 1440 3.58% Δ2 / 360 4.42% Δ3; en-solutions-ai-html 1440 4.30% Δ0 /
  360 7.42% Δ48 (documented carousel autoplay/measurement override); clip 0; content MISSING 0.
- Coverage 2/2 verified; /en and /en/solutions/ai return 200 on aem.live; nav and footer published.

## D-site — redirects sheet live, root answers via redirect, served sitemap matches (2026-11-17)

- Source root `https://www.amd.com/` 301s to `/en.html`, so the root is answered by the sheet: `stardust/redirects.tsv`
  (`/`, `/index.html`, `/en.html` → `/en`; `/en/solutions/ai.html` → `/en/solutions/ai`) PUT as DA `/redirects.json`,
  previewed and published (PUT 201, preview 200, live 200). `curl -sIL` on `/` ends 200 at `/en` on .page and .live.
- `assemble.mjs --verify-origin` exit 0: served sitemap 2 = assembled 2. nav/footer carry `Robots | noindex`, published.
- `da-library.mjs` exit 0: 10 block docs, 2 templates, sheets and the config library tab.

## D2-dynamic — parity.json written, 9/9 replay checks pass on the published origin (2026-11-17)

- `stardust/dynamics/parity.json`: 9 features — self rows done (header menus, timed modal, carousels as
  settled-DOM blocks, video-hero playback, no page errors), owner rows interim (Coveo search, Ask AMD,
  sign-in/cart, locale switcher → source hosts). No listings, so no `helix-query.yaml` and no D2-built pages.
- `dynamics-check.mjs --origin https://main--55a26b6d--aemcoder.aem.live` exit 0: dom-count ×5, video-plays
  (Δt 0.80s), no-page-errors 2/2, martech gate (no tag host requested, all contract parts disabled).
  Report: stardust/qa/dynamics-report.md.

## E-full-site — 2/2 verified on aem.live; restoreAtDelivery behaviours confirmed running (2026-11-17)

- `verify.mjs --all` (base aem.live): 2 checked, 2 verified, 0 failed. `update-coverage.mjs --gate` all-1440 / all-360:
  2/2 rows matched, 0 flips (both gate rows pass).
- Headless render check, first page per template: /en logo-wall marquee translating (rAF, both rows);
  /en/solutions/ai story-carousel advances unpoked within 11 s (Glide autoplay 9 s), hero video playing
  (dynamics-check Δt 0.80s), timed modal opens. Hero/portfolio/news glides: no autoplay on source, none here.

## E2-link-audit — every link resolves; last localizable footer link fixed (2026-11-17)

- `localize-links.mjs --check` found 1 source-host link with a delivered target (footer `https://www.amd.com/en.html`)
  → localized to `/en`, footer re-deployed and published (deploy-batch 1/1 live). Re-check: 0 localizable.
- Live href sweep (both pages incl. nav/footer): 284 distinct hrefs; internal `/en`, `/en/solutions/ai` 200;
  7 in-page fragments; 215 www.amd.com targets outside the 2-page plan stay on the source (scope extension,
  decision in direction.md § Link scope decision); 0 source links left that resolve on the new origin. No 404.
- No captured page is repointed; no capture gaps (`site.captureGaps` empty).

## F-optimize — 0 open findings; source JSON-LD carried over on the AI page (2026-11-17)

- First run: P1 0 · P2 1 (en-solutions-ai-html no JSON-LD; the source carries a BreadcrumbList) + 1 source-parity P2
  (en-html: the source has none either, informational).
- Fix: the source BreadcrumbList, verbatim, as a `JSON-LD` row in the page's metadata block
  (content/en/solutions/ai.html) → the pipeline emits `<script type="application/ld+json">` in the head; page
  re-deployed and published (metadata only, no visual change). Re-run: Open P1 0 · P2 0 · P3 0; fixed P2 1; GATE pass.

## G-aem — nothing to autofix (2026-11-17)

- `autofix-aem.mjs --project . --dry-run`: candidates 0 (no open findings after F); no project edits, no re-deploy.
  verify (E) and optimize (F) results stand: 2/2 verified, open 0/0/0.

## H-report — report written, 5 learnings recorded (2026-11-17)

- `stardust/rollout/report.md`: pages 2/2 verified, templates 2, blocks 13/13, health 100 open 0/0/0, pixel table
  2/2 both widths (strict + documented overrides), dynamic parity table from D2.
- `stardust/learnings.md`: 5 pending entries (carousel autoplay vs content-presence, U+00A0 normalisation, JSON-LD
  carry-over, chrome link localization after the wave, martech contract regression).

## I-dashboard — dashboard written; header parity re-measured on the live host, 6 residuals await the owner (2026-11-17)

- `dashboard.mjs` → stardust/rollout/dashboard/{index.html,data.json}: 2 identified · 2 prototyped · 2 deployed.
- done-check found the header comparison had run on the .page draft shell. Re-explored the header on
  https://main--55a26b6d--aemcoder.aem.live/en per width (1440: 24 states, 360: 30 states; request budget 4000 each,
  the uncapped single run exceeded the 900 s deadline) and re-compared against the contract (profile replica):
  6 errors / 17 warnings (was 12 errors on the shell; motion and control-missing reds cleared).
- The 6 errors, reviewed crop by crop, are instrument artefacts: 4 panel-visual (source crop = whole viewport/drawer
  incl. third-party chat + accessibility widgets; panel content identical), 1 panel-content@360 (source accordion
  triggers are `#…-collapse` anchors, build uses buttons), 1 state-missing@1440 (source hover = underline only, 0 links).
- chrome-compare only accepts owner-signed decisions; proposed (unsigned) entries are in
  stardust/chrome/header-decisions.proposed.json. This is the one open gap (`header_parity:6`) for the owner.

## Handoff — 2/2 pages live on aem.live, rollout A–I complete, runner done-check complete (2026-11-17)

- Delivered: /en (landing) and /en/solutions/ai (program), published; nav/footer published; redirects sheet live.
- Gates on the published origin: en-html 1440 3.58% Δ2 · 360 4.42% Δ3; en-solutions-ai-html 1440 4.30% Δ0 ·
  360 7.42% Δ48 (documented overrides); clip 0; content missing 0; dynamics 9/9; optimize open 0/0/0.
- Runner `/done-check`: `{"complete":true,"gaps":[]}`.
- Owner follow-ups: martech parts (all disabled, stardust/martech-handoff.md); search / assistant / sign-in / locales
  (dynamic-features.md § Decision batch); header residuals (stardust/chrome/header-decisions.proposed.json, sign to
  accept); 24 accepted.json entries from recreate; 5 pending learnings.
