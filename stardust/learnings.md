# Learnings — www.amd.com replica (2 pages)

### Autoplaying carousels read as hidden content in the published-origin gate
- failure class: measurement (content-presence false-hidden)
- evidence: gate-all en-solutions-ai-html 1440/360 — story-carousel autoplays every 9 s on source and build (as source), so the origin and build probes land on different slides; 3–4 slides reported HIDDEN on one side only; resolved by a documented override in `stardust/replica/gates/all-<w>/overrides.json`
- proposed change: `skills/replica/reference/source-fidelity-gate.md` § The all-pages published-origin gate — freeze timer-driven carousels at their first slide on BOTH sides before content-presence (the capture freeze already exists for pixels), or treat an item that is inRoot and a carousel slide on both sides as present
- status: pending

### DA pipeline normalises U+00A0 to a space, shifting line wraps
- failure class: silent-render
- evidence: en-solutions-ai-html — the source copy carries `&nbsp;` ("full-stack&nbsp;solutions"); `stardust/migrated/en/solutions/ai.html` keeps U+00A0, the served `.plain.html` has none; two feature-card paragraphs wrap one line differently, 360 Δh 48 px
- proposed change: `skills/deploy/SKILL.md` § DA content format — note the normalisation; carry a source non-breaking space as `white-space: nowrap` span or accept it in the gate's height budget with a named residual
- status: pending

### Source JSON-LD not carried into the delivered page
- failure class: content-loss (metadata)
- evidence: rollout F-optimize — en-solutions-ai-html served no JSON-LD while the source carries a BreadcrumbList; fixed by a verbatim `JSON-LD` row in the page metadata block (the pipeline emits it in the head)
- proposed change: `skills/migrate/reference/content-preservation.md` § metadata-and-jsonld — the renderer copies every source `application/ld+json` block into a `JSON-LD` metadata row; delivery-lint flags a captured JSON-LD the authored metadata lacks
- status: pending

### A chrome link to a delivered page left absolute until the link audit
- failure class: path-safety
- evidence: E2 `localize-links.mjs --check` — footer `https://www.amd.com/en.html` still absolute after C-deliver although `/en` was delivered (the chrome documents were localized before the redirects map knew `/en.html → /en`)
- proposed change: `skills/rollout/SKILL.md` § Phase C — run `localize-links.mjs` over the chrome documents again after the last page of the wave is live, with `--redirects`, before the C-deliver end line
- status: pending

### dynamics-plan --martech regresses a curated contract from thin evidence
- failure class: dynamic-gap
- evidence: rollout B2 — re-running `dynamics-plan.mjs --martech stardust/martech` with only headers/vendors evidence wrote cmp null and 0 routes over the curated OneTrust + 2 GTM routes contract; the curated contract was restored by hand
- proposed change: `skills/dynamics/reference/martech.md` — refuse to overwrite a contract that has more parts than the new evidence supports unless `--force`; tell the caller to run spec-martech first
- status: pending
