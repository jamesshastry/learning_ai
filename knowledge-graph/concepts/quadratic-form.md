---
aliases: ["functional F(x)", "quadratic functional"]
tags: [quadratic-form, optimization]
type: concept
first_seen: scientific-computing/11
sources:
  - course: scientific-computing
    lecture: "11"
    timestamps: ["02:46", "05:41"]
---
# Quadratic Form

A functional F(x) = xᵀAx − 2bᵀx + C whose highest-order term is quadratic; its gradient equals Ax − b (when A is symmetric), so minimizing it recovers the solution to Ax = b.

## Key Points from Sources

- **scientific-computing Lecture 11**

## Related Concepts

- [[Solving Ax = b]] (related to) — Encodes Ax = b so its minimum is the solution of the linear system.
- [[Convex Surface]] (example of) — A quadratic form plots as a convex parabola (bowl) when it is well-posed.
- [[Symmetric Matrix]] (prerequisite for) — A symmetric A is assumed so the gradient collapses to Ax minus b.
