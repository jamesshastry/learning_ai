---
aliases: ["central flows"]
tags: [optimization, theory, edge-of-stability]
type: concept
first_seen: cs312/09
sources:
  - course: cs312
    lecture: "09"
    timestamps: []
---
# Central Flow

An ODE modeling the time-averaged trajectory of gradient descent at the edge of stability, $\dot w=-\eta[\nabla L+\tfrac12\sigma^2(t)\nabla S]$. The variance $\sigma^2$ is the unique choice that holds sharpness constant, which makes the flow match empirical loss and sharpness curves.

## Key Points from Sources

- **cs312 Lecture 09**

## Related Concepts

- [[Gradient Flow]] (contrasts with) — Corrects gradient flow past the EoS threshold
- [[Self-Stabilization]] (uses) — Implicit sharpness penalty term
- [[Effective Sharpness]] (prerequisite for) — Extended to RMSProp via effective sharpness
