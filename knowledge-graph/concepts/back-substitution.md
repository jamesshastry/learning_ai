---
aliases: ["back substitution", "backward substitution", "back substitute"]
tags: [back-substitution, gaussian-elimination, linear-algebra]
type: concept
first_seen: scientific-computing/08
sources:
  - course: scientific-computing
    lecture: "08"
    timestamps: ["07:44", "10:45"]
  - course: scientific-computing
    lecture: "09"
    timestamps: ["02:12"]
---
# Back-Substitution

The process of solving an upper-triangular system by first solving the bottom equation for the last unknown, then substituting upward to solve for the remaining unknowns; its cost is approximately order n squared.

## Key Points from Sources

- **scientific-computing Lecture 08**
- **scientific-computing Lecture 09**

## Related Concepts

- [[Upper-Triangular Form]] (related to) — Requires the system to already be in upper-triangular form.
- [[LU Decomposition]] (part of) — The second solve step, applied to the upper-triangular factor U.
- [[Gaussian Elimination]] (related to) — Gaussian elimination puts a into upper-triangular form so back substitution can finish the solve.
