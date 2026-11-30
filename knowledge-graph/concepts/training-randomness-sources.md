---
aliases: []
tags: [stochasticity, seed-variance, initialization]
type: concept
first_seen: cs312/03
sources:
  - course: cs312
    lecture: "03"
    timestamps: ["41:51", "43:24", "43:34", "44:26", "45:19"]
---
# Training Randomness Sources

The three sources of run-to-run variation: data choice and order (SGD sampling), random initialization (needed for symmetry breaking, for example Xavier and He), and stochastic regularization such as dropout or augmentation. In Keller Jordan's CIFAR-10 study each source alone gives similar spread (about 1 to 1.5 percent std) and they do not add.

## Key Points from Sources

- **cs312 Lecture 03**

## Related Concepts

- [[Chaotic Training Dynamics]] (related to) — Explains why any source saturates to the same variance
- [[Weight Initialization]] (uses) — Initialization is one of the sources
- [[Stochastic Gradient Descent]] (uses) — Minibatch sampling is the main source
