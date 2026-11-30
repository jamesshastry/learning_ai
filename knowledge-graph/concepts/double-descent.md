---
aliases: []
tags: [generalization, theory, statistics, overparameterization]
type: concept
first_seen: cs312/01
sources:
  - course: cs312
    lecture: "01"
    timestamps: ["04:16", "05:10", "05:21"]
  - course: cs312
    lecture: "16"
    timestamps: []
---
# Double Descent

The picture in which test error follows the classical bias-variance U-curve up to a point and then falls again as model complexity keeps growing. The lecture calls it a better intuition than classical theory but still brittle, since with tuned hyperparameters and regularization the curve can look like a single descent.

## Key Points from Sources

- **cs312 Lecture 01**
- **cs312 Lecture 16**

## Related Concepts

- [[Bias-Variance Tradeoff]] (contrasts with) — Extends and revises the classical U-shaped picture
- [[Deep Learning Alchemy]] (example of) — Illustrates how elegant phenomena can be brittle
- [[Minimum-Norm Interpolation]] (uses) — The second descent comes from the min-norm bias
- [[Ridge Regression]] (contrasts with) — Tuned ridge makes the curve monotone
