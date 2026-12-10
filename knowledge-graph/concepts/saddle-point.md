---
aliases: ["Degenerate Critical Point", "saddle", "saddle surface"]
tags: [critical-points, optimization, theory, convex]
type: concept
first_seen: cs312/08
sources:
  - course: cs312
    lecture: "08"
    timestamps: ["06:53", "54:29", "01:01:38", "01:05:43"]
  - course: cs4756
    lecture: "04"
    timestamps: []
  - course: scientific-computing
    lecture: "11"
    timestamps: ["09:01"]
---
# Saddle Point

A critical point whose Hessian has both positive and negative eigenvalues, so some directions open up and some open down. In 1-D an exact saddle has probability 0, but as dimension grows saddles outnumber minima exponentially. They can slow training, and methods add random perturbations to escape them, but gradient descent almost never gets stuck when saddles are strict.

## Key Points from Sources

- **cs312 Lecture 08**
- **cs4756 Lecture 04**
- **scientific-computing Lecture 11**

## Related Concepts

- [[Strict Saddle Property]] (related to) — Strictness lets gradient descent escape
- [[Saddle-to-Saddle Dynamics]] (related to) — Training can pass a series of saddles
- [[Local Minimum]] (contrasts with) — Local minima are much rarer
- [[Gradient Descent]] (related to) — Gradient descent can stall at saddle points where the gradient vanishes
- [[Stochastic Gradient Descent]] (related to) — The noise in SGD helps escape saddle points that trap full-batch gradient descent
- [[Convex Surface]] (contrasts with) — A saddle lacks the single stable minimum that a convex bowl provides.
