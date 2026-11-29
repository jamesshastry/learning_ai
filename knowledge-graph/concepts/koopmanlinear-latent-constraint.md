---
aliases: ["Koopman architecture", "best-fit linear dynamics"]
tags: [koopman, linear-dynamics, forecasting]
type: concept
first_seen: scientific-computing/109
sources:
  - course: scientific-computing
    lecture: "109"
    timestamps: ["00:39", "03:15"]
---
# Koopman/Linear Latent Constraint

Enforcing that the latent dynamics be linear, so that the solution can be written down explicitly for forecasting and modal analysis, i.e. learning a coordinate system in which nonlinear dynamics is approximated linearly.

## Key Points from Sources

- **scientific-computing Lecture 109**

## Related Concepts

- [[Dynamic Mode Decomposition]] (enabled by) — DMD is the data-driven regression that fits the linear solution form.
- [[SINDy]] (contrasts with) — Linearity versus parsimony are the two competing latent regularizations.
