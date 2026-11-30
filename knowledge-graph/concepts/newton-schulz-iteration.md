---
aliases: ["Newton-Schultz"]
tags: [optimization, numerical-methods]
type: concept
first_seen: cs312/06
sources:
  - course: cs312
    lecture: "06"
    timestamps: ["55:48", "57:20", "58:43"]
---
# Newton-Schulz Iteration

A fixed-point iteration, such as the cubic $Y_{k+1}=\tfrac12Y_k(3I-(G^\top G)Y_k^2)$, that approximates $G(G^\top G)^{-1/2}=UV^\top$ using only matrix multiplications. This sets all singular values to the sign of their value without an SVD. Real Muon uses a quintic with modified coefficients, run for about 5 steps.

## Key Points from Sources

- **cs312 Lecture 06**

## Related Concepts

- [[Singular Value Decomposition]] (contrasts with) — Much cheaper on GPUs, at the cost of accuracy
- [[Muon Optimizer]] (component of) — The orthogonalization step
