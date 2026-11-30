---
aliases: ["implicit sharpness regularization"]
tags: [optimization, sharpness, implicit-bias]
type: concept
first_seen: cs312/09
sources:
  - course: cs312
    lecture: "09"
    timestamps: []
---
# Self-Stabilization

The mechanism by which oscillation along the top eigenvector reduces sharpness. A third-order Taylor expansion adds $\tfrac12x^2\nabla S$ to the gradient, which is gradient descent on sharpness with effective step $\tfrac12\eta x^2$.

## Key Points from Sources

- **cs312 Lecture 09**

## Related Concepts

- [[Edge of Stability]] (enables) — Keeps sharpness from exceeding the threshold
- [[Central Flow]] (prerequisite for) — Supplies the sharpness penalty term in the flow
