# Prototype gate — every crafted prototype, 360px

2026-11-17T00:36:06.852Z · **0 PASS / 2 FAIL / 0 error of 2**

Verdict: overlap pixel % ≤ 10 AND |Δh| ≤ 5% of origin height AND clipped ≤ 0 (+ documented allowance)

Calibration — pixel-only verdict (criteria 1+2): **2 PASS**; full verdict (1–4): **0 PASS**. Failing by criterion: pixel 0, height 0, clip 0, content 0, units 2; content n/a (origin not probed) 0.
| page | template | tier | origin | browser | pixel % (text %) | Δh px | clipped | content | units | verdict | reasons |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `/en-solutions-ai-html-proposed.html` | - | - | stitch-live | chrome | 1.47 | 0 | 0 | n/a | off 7 hidden 10 missing 7 | FAIL (elements) | units off 7 hidden 10 missing 7 |
| `/en-html-proposed.html` | - | - | stitch-live | chrome | 4.44 | 2 | 0 | n/a | off 0 hidden 19 missing 0 | FAIL (elements) | units off 0 hidden 19 missing 0 |
