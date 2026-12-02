---
_provenance:
  writtenBy: stardust:replica
  writtenAt: 2026-11-16T22:54:03Z
  againstInput: https://www.amd.com/en.html
  readArtifacts:
    - stardust/current/PRODUCT.md
    - stardust/current/DESIGN.md
    - stardust/current/DESIGN.json
---

# Direction — preserve mode (same-design migration)

Mode: PRESERVE. The target spec is the captured current state of https://www.amd.com/en.html
(and https://www.amd.com/en/solutions/ai.html), promoted verbatim (no direct invocation, no creative decisions).

Promoted: current/PRODUCT.md → PRODUCT.md · current/DESIGN.md → DESIGN.md ·
current/DESIGN.json → DESIGN.json (at 2026-11-16T22:54:03Z).

Permitted deltas: ONLY the entries of stardust/replica/inconsistency-register.md
(empty — pure replica).

Fidelity: ia verbatim · design verbatim · content verbatim.

Hands-off: activated by --hands-off (runner invocation). Roster fixed at the 2 pages selected in
stardust/.labs/site-plan.json (scope: pages); no volume cap applies. Gate breakpoints 1440,360
("desktop,mobile"). Publish decision: publish (owner, recorded in eds-conversion-log.md).
Martech: owner asked to keep analytics, tags and consent — carried over with every part disabled.

Named assumptions (hands-off):
- Fonts: Klavika (licensed, Process Type Foundry) and Font Awesome Pro are not rehosted; a
  metric-matched substitute follows the brand family name in the stack. Open Sans (OFL) is self-hosted.

## Link scope decision — out-of-scope internal targets repointed (2026-11-17)

The run's scope is fixed at two pages (`/en`, `/en/solutions/ai`). Internal links on `/en`
to pages outside that scope are scope extension, so they point back to the source site
(`https://www.amd.com/<path>.html`), as `/en/solutions/ai` already did: 13 hrefs, e.g.
`/en/products/processors/server/epyc`, `/en/developer`, `/en/solutions/ai/silo-ai`. Links
to `/en/solutions/ai` stay root-relative.
