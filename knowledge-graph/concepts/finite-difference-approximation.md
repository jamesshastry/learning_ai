---
aliases: ["finite difference policy gradient", "finite differences", "finite difference formula", "slope formula", "central difference"]
tags: [optimization, robotics, finite-differences, numerical-differentiation]
type: concept
first_seen: cs234/05
sources:
  - course: cs234
    lecture: "05"
    timestamps: ["27:39", "27:48", "28:03"]
  - course: scientific-computing
    lecture: "15"
    timestamps: ["05:19", "11:53"]
  - course: scientific-computing
    lecture: "40"
    timestamps: ["02:08", "03:36", "03:59"]
---
# Finite Difference Approximation

Estimating the policy gradient by perturbing the policy parameters slightly, measuring performance, and stepping in the improving direction, without analytic gradients or autodiff. The AIBO quadruped walking example (Kohl and Stone, 2004) learned a much faster gait this way in about four hours on real hardware.

## Key Points from Sources

- **cs234 Lecture 05**
- **scientific-computing Lecture 15**
- **scientific-computing Lecture 40**

## Related Concepts

- [[Policy Gradients]] (example of) — A numerical estimate of the same gradient
- [[Score Function]] (contrasts with) — The analytic route computes the gradient from log-probabilities instead
- [[Center Difference Discretization]] (composes) — Central difference is a symmetric finite difference using neighbors on both sides.
- [[Forward and Backward Difference]] (composes) — One-sided finite differences used at boundary points.
- [[Taylor Series Expansion]] (prerequisite for) — The slope formulas are derived by adding or subtracting Taylor expansions.
- [[Discretization]] (composes) — Replacing derivatives with finite differences discretizes the equation.
