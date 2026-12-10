---
aliases: []
tags: [benchmarks, evaluation, code-generation]
type: concept
first_seen: cs329z/18
sources:
  - course: cs329z
    lecture: "18"
    timestamps: ["25:19", "26:23", "27:20"]
---
# HumanEval

A benchmark of 164 short Python function problems, similar to easy interview questions, released by OpenAI in 2021 with the Codex model. It grades code by running unit tests instead of text match, and it made pass@k (sampling many solutions and estimating the chance that one of k passes) standard for code.

## Key Points from Sources

- **cs329z Lecture 18**

## Related Concepts

- [[Pass@k]] (enables) — Introduced the order-free pass@k estimator for code
- [[InterCode]] (prerequisite for) — InterCode made HumanEval-style tasks interactive
