---
aliases: ["steering", "runtime steering", "alignment steering signal"]
tags: [alignment, decoding, reward-models, training-free]
type: concept
first_seen: agentic-ai-summit-2026/114
sources:
  - course: agentic-ai-summit-2026
    lecture: "114"
    timestamps: ["02:56", "03:35"]
---
# Controlled Decoding

Training-free alignment in which the closed-form solution to reward-constrained alignment is applied at inference: the base model's next-token output is combined with an added steering signal derived from trajectory reward under an optimal policy, learnable from an organization's own data.

## Key Points from Sources

- **agentic-ai-summit-2026 Lecture 114**

## Related Concepts

- [[Token-Level Reward Model]] (enabled by) — Token-level rewards make early, per-token steering computationally feasible.
- [[Weak-to-Strong Guidance]] (enables) — Steering at decode time lets a small model guide a much larger one.
