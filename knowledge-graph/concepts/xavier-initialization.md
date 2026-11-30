---
aliases: ["Glorot initialization"]
tags: [deep-learning, initialization, training]
type: concept
first_seen: cs221/04
sources:
  - course: cs221
    lecture: "04"
    timestamps: ["1:02:56", "1:04:14", "1:04:44", "1:05:04"]
---
# Xavier Initialization

Draw weights from a standard normal scaled by $1/\sqrt{d_{in}}$, since a dot product of $d_{in}$ standard-normal terms has scale about $\sqrt{d_{in}}$. This makes output magnitudes invariant to input dimension, and the normal can be truncated to $[-3,3]$ to avoid outliers.

## Key Points from Sources

- **cs221 Lecture 04**

## Related Concepts

- [[Weight Initialization]] (example of) — A specific scheme
- [[Exploding and Vanishing Gradient Problem]] (contrasts with) — Prevents bad scale at the start of training
