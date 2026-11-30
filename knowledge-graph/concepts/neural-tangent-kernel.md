---
aliases: ["NTK"]
tags: [theory, scaling-limits]
type: concept
first_seen: cs312/06
sources:
  - course: cs312
    lecture: "06"
    timestamps: ["08:26", "09:29", "10:12"]
---
# Neural Tangent Kernel

The infinite-width limit obtained with a $1/\sqrt m$ output scale and $O(1)$ learning rate. Weights barely move, so the model is a local expansion around init that reduces to regression on gradient features. It is stable but learns no features, giving near-zero word-analogy performance and no semantic structure in embeddings.

## Key Points from Sources

- **cs312 Lecture 06**

## Related Concepts

- [[Feature Learning]] (contrasts with) — First layer is nearly constant in the NTK limit
- [[Maximal Update Parametrization]] (contrasts with) — muP is the nontrivial alternative
