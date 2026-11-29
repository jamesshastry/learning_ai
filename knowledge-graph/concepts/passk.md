---
aliases: ["pass at k", "pass@1"]
tags: [evaluation, metrics, code, math, reasoning]
type: concept
first_seen: cme295/07
sources:
  - course: cme295
    lecture: "07"
    timestamps: ["17:15", "18:18", "24:02", "25:20"]
  - course: cmu-agents-f26
    lecture: "06"
    timestamps: ["40:00"]
---
# Pass@k

The probability that at least one of k attempts succeeds, relevant when you can afford multiple attempts and have a verifier (e.g., test cases). Estimated without bias by sampling n >= k outputs with c correct: pass@k = 1 - C(n-c, k) / C(n, k), derived from drawing k failures without replacement. pass@1 reduces to c/n; pass@k rises with temperature up to a sweet spot (~0.8) and degrades past T~1.

## Key Points from Sources

- **cme295 Lecture 07**
- **cmu-agents-f26 Lecture 06**

## Related Concepts

- [[Self-Consistency]] (contrasts with) — consensus@k is used when no inference-time verifier exists
- [[Sampling Temperature]] (related to) — At T=0 pass@k is flat in k; higher T adds diversity until outputs degrade
- [[Execution-Based Code Evaluation]] (part of) — The metric depends on executable tests as its correctness oracle.
