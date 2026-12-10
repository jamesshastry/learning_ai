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
    timestamps: ["15:18", "16:25"]
---
# Gradient Clipping

The classic RNN workaround: run the model in the unstable regime and rescale large gradients. It does not fix vanishing gradients, and clipped gradients are degenerate. They are often not a descent direction, so the loss tends to plateau far above where it should.

## Key Points from Sources

- **cs224r Lecture T1**
- **cs312 Lecture 02**
- **cs312 Lecture 12**

## Related Concepts

- [[Huber Loss]] (related to) — Complementary stabilizer
- [[Adam Optimizer]] (related to) — Feeds the clipped gradient to the optimizer
- [[Exploding and Vanishing Gradient Problem]] (related to) — Addresses only the exploding half
