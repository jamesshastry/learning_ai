---
aliases: ["behavioral clustering"]
tags: [selection, code-generation, diversity]
type: concept
first_seen: cs329a/08
sources:
  - course: cs329a
    lecture: "08"
    timestamps: ["07:20", "07:46", "16:50", "29:38"]
---
# Solution Clustering

After filtering by example tests, programs are grouped by semantic equivalence, judged by their outputs on new test inputs from a separate test-input generation model. Syntactically different programs can fall in one cluster. Submitting from different clusters spends the limited submissions on diverse candidates.

## Key Points from Sources

- **cs329a Lecture 08**

## Related Concepts

- [[n@k Metric]] (related to) — Improves performance under a submission cap
- [[Reward Model]] (contrasts with) — Heuristic selection in AlphaCode vs learned scoring in AlphaCode 2
