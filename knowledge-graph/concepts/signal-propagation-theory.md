---
aliases: ["signal propagation"]
tags: [theory, initialization, depth]
type: concept
first_seen: cs312/11
sources:
  - course: cs312
    lecture: "11"
    timestamps: []
---
# Signal Propagation Theory

Mean-field style analysis of a random network at init. It tracks magnitudes (activation variance $q^l$, gradient variance $\tilde q^l$) and geometry (input correlation $c^l$, Jacobian spectrum) across depth. The aim is that magnitudes and angles do not become degenerate.

## Key Points from Sources

- **cs312 Lecture 11**

## Related Concepts

- [[Edge of Chaos]] (enables) — Predicts the critical initialization line
- [[Trainable Depth]] (enables) — Gives a depth scale from the multiplier chi_1
- [[Maximal Update Parametrization]] (related to) — Same variance-tracking style as muP
