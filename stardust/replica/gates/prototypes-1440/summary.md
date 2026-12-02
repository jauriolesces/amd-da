# Prototype gate — every crafted prototype, 1440px

2026-11-17T00:35:52.775Z · **1 PASS / 1 FAIL / 0 error of 2**

Verdict: overlap pixel % ≤ 10 AND |Δh| ≤ 5% of origin height AND clipped ≤ 0 (+ documented allowance)

Calibration — pixel-only verdict (criteria 1+2): **2 PASS**; full verdict (1–4): **1 PASS**. Failing by criterion: pixel 0, height 0, clip 0, content 0, units 1; content n/a (origin not probed) 0.
| page | template | tier | origin | browser | pixel % (text %) | Δh px | clipped | content | units | verdict | reasons |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `/en-html-proposed.html` | - | - | stitch-live | chrome | 3.62 | 2 | 0 | n/a | off 0 hidden 0 missing 0 | PASS | - |
| `/en-solutions-ai-html-proposed.html` | - | - | stitch-live | chrome | 2.83 | 0 | 0 | n/a | off 12 hidden 5 missing 11 | FAIL (elements) | units off 12 hidden 5 missing 11 |
