---
aliases: ["mode truncation", "numerical round-off modes"]
tags: [rank-truncation, numerical-error, model-selection]
type: concept
first_seen: scientific-computing/103
sources:
  - course: scientific-computing
    lecture: "103"
    timestamps: ["11:49", "13:46"]
---
# Rank Truncation

Choosing how many POD modes to keep; low-energy modes may sit at the integrator's 10^-5 to 10^-6 round-off floor and be pure numerical artifacts, so including them can make the model worse than a single-mode model.

## Key Points from Sources

- **scientific-computing Lecture 103**

## Related Concepts

- [[Singular Value Decomposition]] (enabled by) — The decay plot plus inspection of mode shapes determines the cutoff.
- [[Galerkin Projection]] (component of) — The chosen rank fixes the dimension of the projected ODE system.
