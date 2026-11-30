---
aliases: []
tags: [optimization, theory, ode]
type: concept
first_seen: cs312/09
sources:
  - course: cs312
    lecture: "09"
    timestamps: []
---
# Gradient Flow

The continuous-time limit of gradient descent, $\dot w=-\nabla L(w)$. It tracks training well before sharpness reaches the edge of stability, but afterward keeps increasing sharpness and diverges from empirical training.

## Key Points from Sources

- **cs312 Lecture 09**

## Related Concepts

- [[Gradient Descent]] (related to) — Continuous-time approximation of GD
- [[Central Flow]] (contrasts with) — Central flow adds a sharpness penalty that gradient flow lacks
