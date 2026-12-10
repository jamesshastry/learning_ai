---
aliases: []
tags: [optimization, theory, ode]
type: concept
first_seen: cs312/09
sources:
  - course: cs312
    lecture: "09"
    timestamps: ["11:23", "12:09", "42:38"]
---
# Gradient Flow

The continuous-time version of gradient descent, $\dot w=-\eta\nabla L(w)$. It keeps only up to the second-order (quadratic) behavior. It matches real training well before the Edge of Stability, but afterward predicts that sharpness rises forever, which is wrong.

## Key Points from Sources

- **cs312 Lecture 09**

## Related Concepts

- [[Gradient Descent]] (related to) — Continuous-time approximation of GD
- [[Central Flow]] (contrasts with) — Central flow adds the sharpness penalty that gradient flow lacks
