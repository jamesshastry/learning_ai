---
aliases: []
tags: [optimization, momentum, batch-size]
type: concept
first_seen: cs312/09
sources:
  - course: cs312
    lecture: "09"
    timestamps: []
---
# Momentum and Sharpness

The interaction of heavy-ball momentum with the stability threshold. At large batch, alternating gradients accumulate as $g/(1+\beta)$ so stable sharpness increases by $1+\beta$. At small batch, noise variances accumulate as $1/(1-\beta)$ so momentum lowers sharpness.

## Key Points from Sources

- **cs312 Lecture 09**

## Related Concepts

- [[Edge of Stability]] (related to) — Shifts where sharpness plateaus
- [[Learning Rate]] (related to) — Threshold depends on eta and beta jointly
