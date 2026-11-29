---
aliases: ["dt halving study"]
tags: [convergence, stability]
type: concept
first_seen: scientific-computing/54
sources:
  - course: scientific-computing
    lecture: "54"
    timestamps: ["12:22"]
---
# Convergence Study

A practical stability check that repeatedly halves the time step dt and verifies the solution stops changing; if the solution changes on halving, it is not yet converged.

## Key Points from Sources

- **scientific-computing Lecture 54**

## Related Concepts

- [[CFL Condition]] (related to) — Used to confirm stability when the CFL cannot be computed explicitly.
- [[Nonlinear Schrodinger Equation]] (example of) — Needed because this equation lacks an explicit CFL formula.
