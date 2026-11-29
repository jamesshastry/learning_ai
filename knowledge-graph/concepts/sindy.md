---
aliases: ["sparse identification of nonlinear dynamics", "Cindy", "SINDy regression", "Sparse Identification of Nonlinear Dynamics"]
tags: [sindy, sparse-regression, model-discovery]
type: concept
first_seen: scientific-computing/109
sources:
  - course: scientific-computing
    lecture: "109"
    timestamps: ["06:15", "07:29"]
  - course: scientific-computing
    lecture: "22"
    timestamps: ["08:44"]
---
# SINDy

A sparsity-promoting Ax = b regression in which b is the measured derivative x-dot, A is a library of candidate right-hand-side terms, and the solved weights are forced sparse by an L1 or L0 penalty so only a few library terms survive.

## Key Points from Sources

- **scientific-computing Lecture 109**
- **scientific-computing Lecture 22**

## Related Concepts

- [[Parsimony]] (instance of) — SINDy is the concrete mechanism for enforcing parsimonious dynamics.
- [[PySINDy]] (component of) — Packaged and pip-installable, now in a second edition.
- [[Sparsity Promotion]] (example of) — Applies the same sparsity-promoting regression to system identification.
- [[Candidate Function Library]] (related to) — Uses a library of candidate terms just as the curve-fitting version does.
