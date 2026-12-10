---
aliases: ["correlation length"]
tags: [theory, depth, prediction]
type: concept
first_seen: cs312/11
sources:
  - course: cs312
    lecture: "11"
    timestamps: ["36:12", "36:41", "37:18", "38:27"]
---
# Trainable Depth

The depth scale $\xi_c=-1/\log\chi_1$, a half-life for how fast two inputs collapse onto each other. Signal vanishes after a few multiples of it. Dashed lines at 2, 4 and 6 times $\xi_c$ match the regions of high MNIST accuracy with SGD as $\sigma_w$ and depth vary, and a similar prediction holds with dropout at every layer.

## Key Points from Sources

- **cs312 Lecture 11**

## Related Concepts

- [[Edge of Chaos]] (related to) — Grows without bound as chi_1 approaches 1
- [[Signal Propagation Theory]] (part of) — A concrete testable prediction of the theory
