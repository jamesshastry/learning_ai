---
aliases: ["domain-specific eval"]
tags: [evaluation, best-practices]
type: concept
first_seen: cs329z/05
sources:
  - course: cs329z
    lecture: "05"
    timestamps: ["01:11:22", "01:12:58", "01:13:07"]
---
# Custom Domain Evaluation

Building an evaluation for the specific task your agent performs (for example a calendar eval) instead of optimizing for headline benchmarks like SWE-bench, unless you are building a general coding harness. It should cover representative, diverse and edge cases with metrics that include cost and latency, and it is what makes optimization possible.

## Key Points from Sources

- **cs329z Lecture 05**

## Related Concepts

- [[Prompt Optimizer]] (enables) — Optimization needs data and a metric
- [[Spectrum of Agency]] (related to) — Evals ground the decision of where on the spectrum to build
