---
aliases: ["residual in time"]
tags: [recurrence, stability, gradient-flow]
type: concept
first_seen: cs312/13
sources:
  - course: cs312
    lecture: "13"
    timestamps: ["24:19", "24:46", "25:44", "26:50"]
---
# Time Residual Recurrence

Adding a residual connection to the hidden-state update across time. The state RMS, normally steady, piles up over time, and gradients to early positions blow up while the recent tokens that matter get little. It barely trains (final loss 5.48). Adding a norm fixes the gradients but is still worse than the plain RNN, because the residual adds little and the norm limits the model further.

## Key Points from Sources

- **cs312 Lecture 13**

## Related Concepts

- [[Residual Connection]] (related to) — Residual idea applied along time instead of depth
- [[Exploding and Vanishing Gradient Problem]] (related to) — Source of unstable gradients
- [[Gated Residual Connection]] (contrasts with) — A residual across time needs a gate to work
