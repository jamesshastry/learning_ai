---
aliases: ["implicit sharpness regularization"]
tags: [optimization, sharpness, implicit-bias]
type: concept
first_seen: cs312/09
sources:
  - course: cs312
    lecture: "09"
    timestamps: ["08:34", "09:59", "10:12"]
---
# Self-Stabilization

The way oscillation along the top eigenvector lowers sharpness. With $w=\bar w+xu$, the third Taylor term adds $\tfrac12x^2\nabla S(\bar w)$ to the gradient, because $u^\top H u$ is the top eigenvalue. This is gradient descent on sharpness with step $\tfrac12\eta x^2$, so bigger oscillations push sharpness down harder.

## Key Points from Sources

- **cs312 Lecture 09**

## Related Concepts

- [[Edge of Stability]] (enables) — Keeps sharpness from running past the threshold
- [[Central Flow]] (prerequisite for) — Supplies the sharpness penalty term in the flow
