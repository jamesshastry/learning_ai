---
aliases: []
tags: [optimization, geometry, spectral]
type: concept
first_seen: cs312/06
sources:
  - course: cs312
    lecture: "06"
    timestamps: ["49:49", "52:00", "53:19"]
---
# Operator Norm Steepest Descent

Replace the $\ell_2$ proximal step of gradient descent with a hard operator-norm trust region: $\arg\min_{\|\Delta W\|_{op}\le\rho}\langle G,\Delta W\rangle_F$. By operator/nuclear norm duality the solution is $-\rho UV^\top$, which makes the weight update an isometry and controls one of the three activation-change terms.

## Key Points from Sources

- **cs312 Lecture 06**

## Related Concepts

- [[Muon Optimizer]] (prerequisite for) — Idealized Muon applies this to each matrix parameter
- [[Maximal Update Parametrization]] (related to) — Motivated by controlling the update's effect on activations
