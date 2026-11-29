---
aliases: ["diagonal dominance", "diagonally dominant", "strict diagonal dominance"]
tags: [diagonal-dominance, convergence, linear-algebra]
type: concept
first_seen: scientific-computing/10
sources:
  - course: scientific-computing
    lecture: "10"
    timestamps: ["07:46"]
  - course: scientific-computing
    lecture: "45"
    timestamps: ["04:03"]
---
# Strict Diagonal Dominance

A matrix property where each diagonal entry exceeds the off-diagonal entries in its row, which guarantees convergence of iterative schemes; the finite-difference Poisson case is a marginal case because the off-diagonal terms equal the diagonal.

## Key Points from Sources

- **scientific-computing Lecture 10**
- **scientific-computing Lecture 45**

## Related Concepts

- [[Convergence]] (prerequisite for) — Strict diagonal dominance guarantees the iteration will converge.
- [[Jacobi Iteration]] (related to) — Rearranging rows to achieve it lets the Jacobi scheme converge safely.
- [[Jacobi Iteration]] (prerequisite for) — Strict diagonal dominance ensures the iteration converges.
