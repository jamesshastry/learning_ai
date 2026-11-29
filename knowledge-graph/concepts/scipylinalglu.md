---
aliases: ["lu command", "scipy lu", "solve_triangular"]
tags: [scipy, python, lu-decomposition]
type: concept
first_seen: scientific-computing/09
sources:
  - course: scientific-computing
    lecture: "09"
    timestamps: ["11:36"]
---
# scipy.linalg.lu

The SciPy routine lu(a) that returns permutation matrix P, lower-triangular L, and upper-triangular U; combined with solve_triangular for the forward and back substitution steps, which must be told the matrix is triangular to stay order n-squared.

## Key Points from Sources

- **scientific-computing Lecture 09**

## Related Concepts

- [[LU Decomposition]] (example of) — Provides the practical Python implementation of LU-based ax = b solving.
- [[Forward Substitution]] (related to) — solve_triangular on L performs the forward substitution step.
