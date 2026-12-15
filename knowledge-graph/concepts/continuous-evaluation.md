---
aliases: ["live benchmark", "live benchmarks", "evolving benchmark", "continuously refreshed benchmark", "Dynamic Benchmark"]
tags: [evaluation, benchmarks, contamination, reliability]
type: concept
first_seen: cmu-agents-f26/17
sources:
  - course: cmu-agents-f26
    lecture: "17"
    timestamps: ["48:13", "49:59"]
  - course: cmu-agents-f26
    lecture: "22"
    timestamps: ["36:21", "36:53"]
  - course: cs294-agentic-f25
    lecture: "04"
    timestamps: ["21:18"]
  - course: cs329a
    lecture: "17"
    timestamps: ["02:22", "53:19", "55:18"]
---
# Continuous Evaluation

A benchmark with test cases that are continuously updated or periodically regenerated, preventing data contamination and maintaining relevance with real-world data shifts. Examples include LiveCodeBench and DynaBench.

## Key Points from Sources

- **cmu-agents-f26 Lecture 17**
- **cmu-agents-f26 Lecture 22**
- **cs294-agentic-f25 Lecture 04**
- **cs329a Lecture 17**

## Related Concepts

- [[Construct Validity]] (related to) — The new tasks still need to come from people and cover the claimed work.
- [[Static Benchmark]] (contrasts with) — Fixed benchmarks saturate and can leak into training, while live ones can keep pace.
- [[Data Contamination]] (resists) — Dynamic benchmarks prevent memorization of test cases
- [[Benchmark Contamination]] (contrasts with) — Fresh data avoids training-set leakage
- [[DeepScholar-Bench]] (related to) — Primary example
