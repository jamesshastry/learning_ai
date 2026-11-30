---
aliases: ["Iteration", "Iteration Method", "iteration schemes", "iterative solvers", "iteration scheme", "iterative method", "GMRES", "BiCGSTAB", "Iterative Solver"]
tags: [iteration, numerical-methods, iterative-methods, ax-equals-b, iterative-solvers, linear-algebra, gmres]
type: concept
first_seen: scientific-computing/04
sources:
  - course: scientific-computing
    lecture: "04"
    timestamps: ["00:08", "02:15"]
  - course: scientific-computing
    lecture: "10"
    timestamps: ["00:08"]
  - course: scientific-computing
    lecture: "45"
    timestamps: ["03:26", "04:30"]
  - course: scientific-computing
    lecture: "47"
    timestamps: ["14:13", "14:38"]
---
# Iterative Methods

A computational process that repeatedly applies a function to a value to march toward a solution, generically written as P_{k+1} = G(P_k) and implemented with a for-loop. It underpins root-finding, linear algebra, differential-equation time-stepping, and machine learning.

## Key Points from Sources

- **scientific-computing Lecture 04**
- **scientific-computing Lecture 10**
- **scientific-computing Lecture 45**
- **scientific-computing Lecture 47**

## Related Concepts

- [[For Loop]] (composes) — Iteration is foundationally built upon a for-loop structure.
- [[Fixed Point]] (related to) — Iteration schemes are analyzed by whether they converge to a fixed point.
- [[Newton-Raphson Iteration]] (example of) — Newton-Raphson is the first specific iteration scheme introduced.
- [[Solving Ax = b]] (related to) — Provides a third way to solve Ax = b beyond Gaussian elimination and LU.
- [[Gaussian Elimination]] (contrasts with) — Iterative methods can beat the O(n^2) cost of LU for large-scale systems.
- [[Jacobi Iteration]] (example of) — Jacobi iteration is a basic iterative scheme built from the update rule.
- [[LU Decomposition]] (contrasts with) — They aim to beat the order N squared baseline set by LU decomposition.
- [[Initial Guess]] (related to) — Accept an initial guess x0 along with tolerance, iterations, and preconditioners.
