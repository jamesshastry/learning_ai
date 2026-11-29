---
aliases: ["forward difference", "backward difference", "one-sided difference", "endpoint formulas", "forward Euler in time"]
tags: [forward-backward-difference, boundary-points, finite-differences, endpoints, time-stepping]
type: concept
first_seen: scientific-computing/15
sources:
  - course: scientific-computing
    lecture: "15"
    timestamps: ["14:14", "15:21"]
  - course: scientific-computing
    lecture: "17"
    timestamps: ["02:57", "04:03"]
  - course: scientific-computing
    lecture: "50"
    timestamps: ["02:10"]
---
# Forward Difference Discretization

A finite-difference approximation of a time derivative using the point in front minus the current point divided by the step, evaluating the right-hand side at the current time point.

## Key Points from Sources

- **scientific-computing Lecture 15**
- **scientific-computing Lecture 17**
- **scientific-computing Lecture 50**

## Related Concepts

- [[Central Difference]] (contrasts with) — Used at boundaries where symmetric central differences cannot be applied.
- [[Finite Difference Approximation]] (part of) — A one-sided special case of the finite difference family.
- [[Center-Difference Formula]] (related to) — Used at endpoints because center differences require two-sided neighbors.
- [[Center Difference Discretization]] (contrasts with) — Uses only the forward neighbor instead of both neighbors.
- [[Backward Euler Scheme]] (contrasts with) — Backward Euler evaluates the right-hand side at the future time instead.
