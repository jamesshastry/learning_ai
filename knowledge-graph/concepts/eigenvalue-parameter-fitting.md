---
aliases: ["beta", "eigenvalue parameter", "d-beta", "beta parameter", "parameter adjustment"]
tags: [eigenvalue-problem, bisection, eigenvalue, solve-bvp]
type: concept
first_seen: scientific-computing/39
sources:
  - course: scientific-computing
    lecture: "39"
    timestamps: ["03:36", "14:20"]
  - course: scientific-computing
    lecture: "41"
    timestamps: ["09:10", "09:22"]
---
# Eigenvalue Parameter Fitting

The eigenvalue parameter that is varied instead of the launch angle; changing beta changes the shape of the solution, and its increment d-beta is refined by bisection.

## Key Points from Sources

- **scientific-computing Lecture 39**
- **scientific-computing Lecture 41**

## Related Concepts

- [[Bisection Method]] (related to) — The beta increment d-beta is halved via bisection to converge on the eigenvalue.
- [[Shooting Method]] (part of) — Beta is the search parameter driving the shooting iterations.
- [[Nonlinear Eigenvalue Problem]] (part of) — Fitting the eigenvalue parameter is how the eigenvalue problem is solved.
