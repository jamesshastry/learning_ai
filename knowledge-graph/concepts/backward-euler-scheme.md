---
aliases: ["backward oiler", "implicit Euler"]
tags: [implicit-schemes, stability, backward-euler]
type: concept
first_seen: scientific-computing/50
sources:
  - course: scientific-computing
    lecture: "50"
    timestamps: ["10:11"]
  - course: scientific-computing
    lecture: "51"
    timestamps: ["06:13", "06:58"]
---
# Backward Euler Scheme

An implicit discretization that evaluates a term in the future rather than the present, yielding an amplification factor always at or below one and thus an unconditionally stable scheme regardless of delta x, delta t, or the CFL number.

## Key Points from Sources

- **scientific-computing Lecture 50**
- **scientific-computing Lecture 51**

## Related Concepts

- [[Predictor-Corrector Method]] (related to) — Predictor-corrector methods emulate implicit stability without the matrix solve.
- [[Numerical Stability]] (related to) — Implicit schemes typically buy strong stability at higher cost.
- [[Implicit Scheme]] (example of) — Backward Euler is a canonical implicit scheme with strong stability.
- [[Forward Euler with Center Difference]] (contrasts with) — It is unconditionally stable, the complete opposite of forward Euler.
