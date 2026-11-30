---
aliases: ["Degenerate Critical Point", "saddle", "saddle surface"]
tags: [critical-points, optimization, theory, convex]
type: concept
first_seen: cs312/08
sources:
  - course: cs312
    lecture: "08"
    timestamps: []
  - course: cs4756
    lecture: "04"
    timestamps: []
  - course: scientific-computing
    lecture: "11"
    timestamps: ["09:01"]
---
# Saddle Point

A point in the loss landscape where the gradient is zero but the point is neither a local minimum nor a local maximum — it is a minimum in some directions and a maximum in others. In high-dimensional spaces (many parameters), saddle points are far more common than true local minima. Gradient descent with noise (SGD) often escapes them; pure gradient descent can stall.

## Key Points from Sources

- **cs312 Lecture 08**
- **cs4756 Lecture 04**
- **scientific-computing Lecture 11**

## Related Concepts

- [[Strict Saddle Property]] (related to) — Strictness lets GD escape
- [[Saddle-to-Saddle Dynamics]] (related to) — Linear nets traverse saddle sequences
- [[Local Minimum]] (contrasts with) — Local minima are rarer
- [[Gradient Descent]] (related to) — Gradient descent can stall at saddle points where the gradient vanishes
- [[Stochastic Gradient Descent]] (related to) — The noise in SGD helps escape saddle points that trap full-batch gradient descent
- [[Convex Surface]] (contrasts with) — A saddle lacks the single stable minimum that a convex bowl provides.
