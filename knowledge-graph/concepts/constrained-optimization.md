---
aliases: ["Lagrangian", "constrained optimization", "constraints", "constraint optimization", "SVM optimization", "non-smooth optimization", "Lagrange Multiplier Constrained Optimization"]
tags: [optimization, lagrange-multipliers, calculus-of-variations, constraints, support-vector-machines]
type: concept
first_seen: scientific-computing/104
sources:
  - course: scientific-computing
    lecture: "104"
    timestamps: ["06:41", "07:01", "07:30"]
  - course: scientific-computing
    lecture: "23"
    timestamps: ["02:27"]
  - course: scientific-computing
    lecture: "25"
    timestamps: ["00:48", "00:52"]
  - course: scientific-computing
    lecture: "97"
    timestamps: ["08:50", "09:27", "10:34"]
---
# Constrained Optimization

The device used to impose unit-length modes: maximize ⟨u, ψ⟩ with the added term λ(1 − ‖ψ‖²), then find extremal values by taking partials of the Lagrangian with respect to ψ* and setting them to zero.

## Key Points from Sources

- **scientific-computing Lecture 104**
- **scientific-computing Lecture 23**
- **scientific-computing Lecture 25**
- **scientific-computing Lecture 97**

## Related Concepts

- [[Continuous Formulation of POD]] (component of) — enforces the orthonormality constraint on the modes
- [[Correlation Operator R]] (enables) — differentiating the Lagrangian yields the integral eigenvalue problem for R
- [[Optimization]] (contrasts with) — Adds variable restrictions absent in unconstrained optimization.
- [[Loss Function]] (composes) — Combines an objective function with one or more constraints.
- [[Linear Programming]] (related to) — Linear programming is a special linear case of constrained optimization.
- [[Support Vector Machine]] (part of) — Solving this optimization is how an SVM is trained.
- [[Hinge Loss]] (related to) — Hinge loss smooths the otherwise non-smooth objective.
