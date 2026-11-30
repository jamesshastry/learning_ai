---
aliases: []
tags: [mup, theory]
type: concept
first_seen: cs312/06
sources:
  - course: cs312
    lecture: "06"
    timestamps: ["07:24", "10:19", "40:01"]
---
# Feature Learning

The nontriviality requirement: the change in logits and activations stays at least constant scale (not vanishing with width) for some training step. muP maximizes it by setting the activation-change exponent $r_l=0$. The lecture calls this a weak condition that merely rules out useless stable limits like zero learning rate.

## Key Points from Sources

- **cs312 Lecture 06**

## Related Concepts

- [[Activation Stability]] (related to) — The two properties required together
- [[Neural Tangent Kernel]] (contrasts with) — NTK lacks it
