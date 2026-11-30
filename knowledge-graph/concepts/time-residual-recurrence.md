---
aliases: ["residual in time"]
tags: [recurrence, stability, gradient-flow]
type: concept
first_seen: cs312/13
sources:
  - course: cs312
    lecture: "13"
    timestamps: []
---
# Time Residual Recurrence

Adding a residual connection to the recurrent hidden-state update, which accumulates hidden-state norm over time and makes earlier time-step gradients large, risking explosion. Normalizing the update restores gradient stability but still hurts performance, possibly by removing input-dependent norm changes.

## Key Points from Sources

- **cs312 Lecture 13**

## Related Concepts

- [[Residual Connection]] (example of) — Residual idea applied along time instead of depth
- [[Exploding and Vanishing Gradient Problem]] (related to) — Source of unstable gradients
