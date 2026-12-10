---
aliases: []
tags: [critical-points, theory]
type: concept
first_seen: cs312/08
sources:
  - course: cs312
    lecture: "08"
    timestamps: ["01:06:15", "01:06:28"]
---
# Strict Saddle Property

Every saddle has a direction of nonzero negative curvature. Under this condition, Lee et al. prove gradient descent gets stuck on a saddle with vanishing probability and almost always converges to a local minimum, though no rate follows. Random-perturbation methods are the algorithmic way to escape saddles.

## Key Points from Sources

- **cs312 Lecture 08**

## Related Concepts

- [[Saddle Point]] (related to) — Condition on saddles
- [[Gradient Descent]] (related to) — Guarantee is for plain gradient descent
