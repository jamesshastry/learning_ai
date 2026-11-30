---
aliases: []
tags: [complexity-theory, compression]
type: concept
first_seen: cs312/17
sources:
  - course: cs312
    lecture: "17"
    timestamps: []
---
# Algorithmic Coding Theorem

H(P) <= E[K(x)] <= H(P) + K(P) + O(1). Assigning each sample its shortest program is near-optimal compression, because K(x) <= -log P(x) + K(P) + O(1). K(x) induces the universal distribution proportional to 2^-K(x), a complexity-weighted mixture of computable hypotheses.

## Key Points from Sources

- **cs312 Lecture 17**

## Related Concepts

- [[Kolmogorov Complexity]] (uses) — Bounds expected K
- [[Solomonoff Induction]] (prerequisite for) — Gives the universal prior
