---
aliases: ["gradient norm clipping", "grad norm clipping"]
tags: [optimization, reinforcement-learning, stability, rnn]
type: concept
first_seen: cs224r/T1
sources:
  - course: cs224r
    lecture: "T1"
    timestamps: ["38:33", "38:55"]
  - course: cs312
    lecture: "02"
    timestamps: []
  - course: cs312
    lecture: "12"
    timestamps: []
---
# Gradient Clipping

If the global gradient norm exceeds a threshold (1.0), rescale the gradient to that norm, preserving direction. It does not directly bound Adam's update norm and is applied after accumulation, before the optimizer step.

## Key Points from Sources

- **cs224r Lecture T1**
- **cs312 Lecture 02**
- **cs312 Lecture 12**

## Related Concepts

- [[Huber Loss]] (related to) — Complementary stabilizer
- [[Adam Optimizer]] (related to) — Feeds the clipped gradient to the optimizer
- [[Exploding and Vanishing Gradient Problem]] (related to) — Addresses only the exploding half
