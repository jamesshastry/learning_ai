---
aliases: ["evolving benchmark", "live benchmark", "continuously refreshed benchmark"]
tags: [evaluation, benchmarks]
type: concept
first_seen: cs294-agentic-f25/04
sources:
  - course: cs294-agentic-f25
    lecture: "04"
    timestamps: ["21:18"]
  - course: cs329a
    lecture: "17"
    timestamps: ["02:22", "53:19", "55:18"]
---
# Dynamic Benchmark

A benchmark with test cases that are continuously updated or periodically regenerated, preventing data contamination and maintaining relevance with real-world data shifts. Examples include LiveCodeBench and DynaBench.

## Key Points from Sources

- **cs294-agentic-f25 Lecture 04**
- **cs329a Lecture 17**

## Related Concepts

- [[Data Contamination]] (resists) — Dynamic benchmarks prevent memorization of test cases
- [[Benchmark Contamination]] (contrasts with) — Fresh data avoids training-set leakage
- [[DeepScholar-Bench]] (related to) — Primary example
