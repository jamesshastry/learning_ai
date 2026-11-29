---
aliases: ["gaussian elimination", "elimination algorithm", "Gaussian elimination", "row reduction", "LU decomposition", "direct methods", "direct solver", "backslash", "np.solve"]
tags: [gaussian-elimination, linear-systems, linear-algebra, ax-equals-b, direct-methods, direct-solver]
type: concept
first_seen: scientific-computing/08
sources:
  - course: scientific-computing
    lecture: "08"
    timestamps: ["00:16", "11:37"]
  - course: scientific-computing
    lecture: "09"
    timestamps: ["04:18"]
  - course: scientific-computing
    lecture: "10"
    timestamps: ["01:15"]
  - course: scientific-computing
    lecture: "45"
    timestamps: ["00:24", "05:12"]
---
# Gaussian Elimination and LU Decomposition

A process that uses pivots to zero out entries below the diagonal, driving a matrix into upper-triangular form so the system can be finished with back substitution, at a cost of order n-cubed.

## Key Points from Sources

- **scientific-computing Lecture 08**
- **scientific-computing Lecture 09**
- **scientific-computing Lecture 10**
- **scientific-computing Lecture 45**

## Related Concepts

- [[Ax = b]] (related to) — Solves the linear system Ax = b.
- [[Substitution Trick]] (contrasts with) — Automates and scales what substitution does by hand for small systems.
- [[LU Decomposition]] (prerequisite for) — LU follows the same elimination structure while recording the multipliers in L.
- [[Iterative Methods]] (contrasts with) — Serve as the baseline direct methods that iteration is compared against.
- [[Iterative Solver]] (contrasts with) — Iterative solvers replace direct elimination to reduce cost at scale.
- [[Computational Cost]] (example of) — Its order n-cubed cost is the motivating example of an expensive method.
