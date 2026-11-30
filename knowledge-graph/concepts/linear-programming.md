---
aliases: ["linear program", "LP", "linear programming"]
tags: [optimization, game-theory, linear-programming]
type: concept
first_seen: cs221/11
sources:
  - course: cs221
    lecture: "11"
    timestamps: ["1:03:34", "1:03:42"]
  - course: scientific-computing
    lecture: "25"
    timestamps: ["00:19", "00:28"]
  - course: scientific-computing
    lecture: "26"
    timestamps: ["00:10", "01:22"]
---
# Linear Programming

The optimization framework whose duality gives the proof of the minimax theorem. Optimal mixed strategies for any payoff matrix and number of actions can be computed efficiently with it.

## Key Points from Sources

- **cs221 Lecture 11**
- **scientific-computing Lecture 25**
- **scientific-computing Lecture 26**

## Related Concepts

- [[Minimax Theorem]] (enables) — Duality proves it and LP computes strategies
- [[Constrained Optimization]] (example of) — Linear programming is a subset of constrained optimization with linear structure.
- [[linprog]] (related to) — Solved in Python via the linprog routine.
- [[Slack Variables]] (related to) — Extra slack variables are introduced to solve the constrained problem.
- [[Underdetermined System]] (related to) — With fewer constraints than variables, the LP is underdetermined.
