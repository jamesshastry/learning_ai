---
aliases: []
tags: [optimization, momentum, batch-size]
type: concept
first_seen: cs312/09
sources:
  - course: cs312
    lecture: "09"
    timestamps: ["31:07", "33:34", "35:53"]
---
# Momentum and Sharpness

How heavy-ball momentum moves the sharpness plateau. At full batch, back-to-back gradients point in opposite directions and sum to $g/(1+\beta)$, so the plateau rises by $1+\beta$. At small batch, gradients are close to independent, the noise grows by $1/(1-\beta)$, and the plateau is multiplied by $1-\beta$. Experiments with full batch and batch size 8 confirm both.

## Key Points from Sources

- **cs312 Lecture 09**

## Related Concepts

- [[Edge of Stability]] (related to) — Shifts where sharpness settles
- [[Learning Rate]] (related to) — Effective learning rate is eta/(1+beta) or eta/(1-beta)
- [[Noisy Quadratic Model]] (related to) — Same 1+beta factor seen in the NQM
