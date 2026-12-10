---
aliases: ["SAM"]
tags: [optimization, generalization, sharpness]
type: concept
first_seen: cs312/09
sources:
  - course: cs312
    lecture: "09"
    timestamps: ["01:02:46", "01:03:56", "01:04:50"]
  - course: cs312
    lecture: "17"
    timestamps: []
---
# Sharpness-Aware Minimization

An optimizer that looks for weights whose whole neighborhood has low loss. It finds a bad point in a small ball, $\max_{\|\epsilon\|\le\rho}L(w+\epsilon)$, with one gradient step and takes the gradient there, at extra compute cost. It helps most with label noise and small batches. At batch size 1 it minimizes an average-case perturbation, so it may work for reasons other than sharpness.

## Key Points from Sources

- **cs312 Lecture 09**
- **cs312 Lecture 17**

## Related Concepts

- [[Flat Minima Hypothesis]] (related to) — Puts the flat-minima idea into an algorithm
- [[Sharpness-Aware Pretraining]] (enables) — Used to pretrain flatter models
- [[Sharpness]] (uses) — Reduces it directly
