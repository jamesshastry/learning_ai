---
aliases: ["Jacobi scheme", "Jacobi method", "Jacobi iteration scheme", "Jacobi update rule"]
tags: [jacobi, iterative-methods, jacobi-iteration, iterative-solvers]
type: concept
first_seen: scientific-computing/10
sources:
  - course: scientific-computing
    lecture: "10"
    timestamps: ["02:55"]
  - course: scientific-computing
    lecture: "45"
    timestamps: ["03:45", "04:24"]
---
# Jacobi Iteration

An iterative scheme that solves each equation for one variable, then repeatedly plugs the current guess (x_k, y_k, z_k) into the right-hand sides to produce the next values (x_{k+1}, y_{k+1}, z_{k+1}) until convergence.

## Key Points from Sources

- **scientific-computing Lecture 10**
- **scientific-computing Lecture 45**

## Related Concepts

- [[Iterative Methods]] (example of) — A concrete iterative scheme for solving Ax = b.
- [[Gauss-Seidel Iteration]] (contrasts with) — Gauss-Seidel improves on Jacobi by reusing newly updated values immediately.
- [[Strict Diagonal Dominance]] (related to) — Convergence is guaranteed when the system is strictly diagonally dominant.
- [[Iterative Methods]] (part of) — A specific, foundational iterative scheme.
- [[Strict Diagonal Dominance]] (prerequisite for) — Its convergence is guaranteed when the matrix is strictly diagonally dominant.
