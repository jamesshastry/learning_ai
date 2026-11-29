---
aliases: ["A matrix", "B matrix", "C matrix", "ABC matrices"]
tags: [finite-difference, matrices]
type: concept
first_seen: scientific-computing/48
sources:
  - course: scientific-computing
    lecture: "48"
    timestamps: ["08:40", "08:58", "09:43"]
---
# Derivative Matrices

Matrices that encode finite-difference derivative operators so that spatial derivatives become matrix multiplies; A takes two derivatives in x and y, B takes a derivative in x, and C takes a derivative in y.

## Key Points from Sources

- **scientific-computing Lecture 48**

## Related Concepts

- [[Poisson Equation with Periodic Boundaries]] (related to) — The A matrix is the discretized Laplacian at the heart of the Poisson solve.
- [[Poisson Bracket]] (prerequisite for) — Accurate B and C matrices are needed to compute the Poisson bracket.
