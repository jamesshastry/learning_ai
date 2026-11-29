---
aliases: ["update rule", "iteration step"]
tags: [gradient-descent, optimization]
type: concept
first_seen: scientific-computing/11
sources:
  - course: scientific-computing
    lecture: "11"
    timestamps: ["09:55", "10:19"]
---
# Gradient Descent Update Rule

The rule x_new = x_current − tau · ∇F(x) that updates the current guess by stepping a distance tau in the negative-gradient direction toward the minimum.

## Key Points from Sources

- **scientific-computing Lecture 11**

## Related Concepts

- [[Learning Rate]] (composes) — The step size tau scales how far each update moves downhill.
- [[Gradient Descent]] (part of) — Repeated application of this rule constitutes the gradient descent algorithm.
