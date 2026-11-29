---
aliases: ["relaxation", "relaxation scheme", "relaxation technique", "iteration scheme"]
tags: [relaxation, nonlinear-systems, iteration]
type: concept
first_seen: scientific-computing/40
sources:
  - course: scientific-computing
    lecture: "40"
    timestamps: ["09:11", "09:38", "10:06"]
  - course: scientific-computing
    lecture: "41"
    timestamps: ["05:19", "06:27"]
---
# Relaxation Method

An iterative technique for solving the system of nonlinear equations that arises when a nonlinear BVP is discretized; it starts from a guess and iterates toward the solution, relying heavily on a good initial guess.

## Key Points from Sources

- **scientific-computing Lecture 40**
- **scientific-computing Lecture 41**

## Related Concepts

- [[Direct Solve]] (related to) — Extends the direct-discretization idea to nonlinear problems via iteration.
- [[Linear System (Ax = b)]] (contrasts with) — Solves a nonlinear system iteratively rather than a single linear solve.
- [[solve_bvp]] (part of) — solve_bvp uses a relaxation scheme as its underlying solver.
- [[Shooting Method]] (contrasts with) — Relaxation is an alternative to shooting for solving BVPs.
