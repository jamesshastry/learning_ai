---
aliases: ["damping regimes"]
tags: [optimization, momentum, theory]
type: concept
first_seen: cs312/05
sources:
  - course: cs312
    lecture: "05"
    timestamps: ["09:10", "32:23", "34:08", "38:17"]
---
# Overdamped and Underdamped Momentum

Momentum SGD on a quadratic coordinate behaves like a damped oscillator. Overdamped coordinates move smoothly and match SGD with a larger step size. Underdamped ones oscillate and waste progress. The fastest rate is at the transition, and since beta is shared across coordinates the optimum keeps at least one, the rate-limiting flat direction, overdamped.

## Key Points from Sources

- **cs312 Lecture 05**

## Related Concepts

- [[Momentum]] (component of) — Describes the dynamics of momentum
- [[Noisy Quadratic Model]] (uses) — Rates come from the roots of a quadratic for each coordinate
