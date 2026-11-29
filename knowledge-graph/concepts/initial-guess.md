---
aliases: ["initial guess", "starting point", "being a good guesser", "initial values", "guess", "solution guess", "x0", "warm start"]
tags: [initial-guess, iteration, optimization, curve-fitting, solve-bvp, iterative-solvers, computational-cost]
type: concept
first_seen: scientific-computing/14
sources:
  - course: scientific-computing
    lecture: "14"
    timestamps: ["06:37", "11:00"]
  - course: scientific-computing
    lecture: "24"
    timestamps: ["08:40", "13:49"]
  - course: scientific-computing
    lecture: "41"
    timestamps: ["04:33", "10:02"]
  - course: scientific-computing
    lecture: "47"
    timestamps: ["15:57", "16:08"]
---
# Initial Guess

A starting solution vector supplied to an iterative solver; when time stepping, using the current solution as the guess (rather than the default zeros) sharply reduces the number of iterations needed.

## Key Points from Sources

- **scientific-computing Lecture 14**
- **scientific-computing Lecture 24**
- **scientific-computing Lecture 41**
- **scientific-computing Lecture 47**

## Related Concepts

- [[Newton-Raphson Iteration]] (related to) — Different guesses converge to different roots for multi-root functions.
- [[Local Minimum]] (related to) — Determines which local minimum the iteration settles into.
- [[solve_bvp]] (related to) — A good initial guess is critical for solve_bvp to converge on hard problems.
- [[Nonlinear Eigenvalue Problem]] (prerequisite for) — Strongly nonlinear eigenvalue solutions require a good guess to be found.
- [[Iterative Solvers]] (part of) — One of several options (with tolerance, iterations, preconditioners) for these solvers.
