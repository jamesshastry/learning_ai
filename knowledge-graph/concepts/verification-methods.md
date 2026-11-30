---
aliases: ["Benchmark Verification"]
tags: [evaluation, verification]
type: concept
first_seen: cs329z/13
sources:
  - course: cs329z
    lecture: "13"
    timestamps: ["43:13", "44:13", "1:17:12"]
---
# Verification Methods

The ways an agent's result is scored. They vary along binary vs. continuous (for example SWE-fficiency scoring 20x speedup against a 50x expert as 0.4) and static vs. relative (competition and Elo). Hard-to-verify tasks use LM judges, live evaluation or heuristic proxies, each with its own failure modes. Easy-to-verify means runnable smoothly and a useful metric.

## Key Points from Sources

- **cs329z Lecture 13**

## Related Concepts

- [[LLM-as-Judge]] (related to) — One verification option, covered in depth next lecture
- [[Bradley-Terry / Elo Rating]] (uses) — Relative verification via head-to-head outcomes
- [[Task Formulation]] (component of) — Third part of the task formulation
