---
aliases: ["Iteration", "Iteration Method", "generations", "iteration", "iteration scheme", "iterative method"]
tags: [iteration, numerical-methods, genetic-algorithms, iterative-solvers, linear-algebra]
type: concept
first_seen: scientific-computing/04
sources:
  - course: scientific-computing
    lecture: "04"
    timestamps: ["00:08", "02:15"]
  - course: scientific-computing
    lecture: "27"
    timestamps: ["03:50", "04:03"]
  - course: scientific-computing
    lecture: "45"
    timestamps: ["03:26", "04:30"]
---
# Iteration Scheme

A computational process that repeatedly applies a function to a value to march toward a solution, generically written as P_{k+1} = G(P_k) and implemented with a for-loop. It underpins root-finding, linear algebra, differential-equation time-stepping, and machine learning.

## Key Points from Sources

- **scientific-computing Lecture 04**
- **scientific-computing Lecture 27**
- **scientific-computing Lecture 45**

## Related Concepts

- [[For Loop]] (composes) — Iteration is foundationally built upon a for-loop structure.
- [[Fixed Point]] (related to) — Iteration schemes are analyzed by whether they converge to a fixed point.
- [[Newton-Raphson Method]] (example of) — Newton-Raphson is the first specific iteration scheme introduced.
- [[Genetic Algorithm]] (part of) — The genetic algorithm iterates over successive generations.
- [[Jacobi Iteration]] (example of) — Jacobi iteration is a basic iterative scheme built from the update rule.
- [[Gaussian Elimination]] (contrasts with) — Trades exactness for far lower cost compared to direct elimination.
