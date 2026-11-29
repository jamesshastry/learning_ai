---
aliases: ["operation count", "computational cost", "big-O", "order of complexity", "order n-cubed", "complexity"]
tags: [operation-count, complexity, computational-cost, efficiency, performance]
type: concept
first_seen: scientific-computing/08
sources:
  - course: scientific-computing
    lecture: "08"
    timestamps: ["08:49", "11:04"]
  - course: scientific-computing
    lecture: "09"
    timestamps: ["03:00"]
  - course: scientific-computing
    lecture: "45"
    timestamps: ["00:27", "02:38"]
---
# Computational Cost

A measure of how many operations an algorithm requires; LU reduces per-solve cost from order n-cubed (Gaussian elimination) to two order n-squared triangular solves, while paying order n-cubed once to build the factorization.

## Key Points from Sources

- **scientific-computing Lecture 08**
- **scientific-computing Lecture 09**
- **scientific-computing Lecture 45**

## Related Concepts

- [[Gaussian Elimination]] (related to) — Quantifies why elimination becomes expensive for large matrices.
- [[LU Decomposition]] (related to) — The cost advantage is the main motivation for using LU.
- [[Gaussian Elimination]] (contrasts with) — LU trades one n-cubed factorization for many cheap n-squared solves.
