---
aliases: ["coordinate transformation", "log transform"]
tags: [data-linearization, curve-fitting]
type: concept
first_seen: scientific-computing/19
sources:
  - course: scientific-computing
    lecture: "19"
    timestamps: ["13:34", "14:14"]
---
# Data Linearization

A trick that transforms data (e.g., taking the log of Y for an exponential) so that a nonlinear fit becomes a simple line fit in the new coordinates, which is then transformed back to the original parameters.

## Key Points from Sources

- **scientific-computing Lecture 19**

## Related Concepts

- [[Nonlinear System of Equations]] (contrasts with) — Avoids solving a nonlinear system by reducing it to a linear fit.
- [[Polynomial Interpolation]] (related to) — Reduces the problem to an ordinary line (polynomial) fit.
