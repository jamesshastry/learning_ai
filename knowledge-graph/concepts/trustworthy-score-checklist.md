---
aliases: ["Score Trustworthiness"]
tags: [evaluation, reporting, reproducibility]
type: concept
first_seen: cs329z/13
sources:
  - course: cs329z
    lecture: "13"
    timestamps: []
---
# Trustworthy Score Checklist

Four properties of a trustworthy reported score, from the slides. Fair means using the benchmark's harness, budget and settings and stating deviations. Reproducible means pinning model, harness, dataset and image versions. Transparent means reporting runs, error bars, cost and excluded tasks. Honest means not tuning on the test set, not cherry-picking runs, and shipping the system you report.

## Key Points from Sources

- **cs329z Lecture 13**

## Related Concepts

- [[Evaluation Protocol]] (uses) — Fairness means following the protocol
- [[Pass@k]] (related to) — Cherry-picking pass@1 from 10 runs is the dishonest example
