---
aliases: ["signal propagation"]
tags: [theory, initialization, depth]
type: concept
first_seen: cs312/11
sources:
  - course: cs312
    lecture: "11"
    timestamps: ["27:02", "29:28", "31:12", "34:09", "54:45"]
---
# Signal Propagation Theory

A mean-field, physics-style analysis of a random network at init (Schoenholz et al., Greg Yang). It tracks magnitudes (activation and gradient variances $q^l$ and $\tilde q^l$) and geometry (the correlation $c^l$ of two inputs, and the Jacobian backward) through depth. The goal is a network that stays non-degenerate as depth goes to infinity. It treats the init scales $\sigma_w$ and $\sigma_b$ as part of the architecture.

## Key Points from Sources

- **cs312 Lecture 11**

## Related Concepts

- [[Edge of Chaos]] (enables) — Predicts the critical initialization curve
- [[Trainable Depth]] (enables) — Gives a depth scale from the multiplier chi_1
- [[Maximal Update Parametrization]] (related to) — Same variance-tracking tools, applied at init instead of to optimizer dynamics
