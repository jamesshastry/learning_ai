---
aliases: ["Gauss-Seidel", "gauss seidel method"]
tags: [gauss-seidel, iterative-methods]
type: concept
first_seen: scientific-computing/10
sources:
  - course: scientific-computing
    lecture: "10"
    timestamps: ["10:37"]
---
# Gauss-Seidel Iteration

An acceleration of the Jacobi scheme that immediately uses each freshly computed value (e.g., x_{k+1} when updating y) since it is a better approximation than the old value, roughly halving the number of iterations needed.

## Key Points from Sources

- **scientific-computing Lecture 10**

## Related Concepts

- [[Jacobi Iteration]] (contrasts with) — Reuses updated values within the same step to converge about twice as fast.
- [[Convergence]] (related to) — Accelerates convergence, cutting the example from ~19 to ~10 iterations.
