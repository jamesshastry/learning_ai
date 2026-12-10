---
aliases: []
tags: [theory, initialization, jacobian]
type: concept
first_seen: cs312/11
sources:
  - course: cs312
    lecture: "11"
    timestamps: ["01:03:27", "01:03:45", "01:05:22", "01:06:01"]
---
# Dynamical Isometry

Keeping the singular values of the end-to-end Jacobian tightly near 1, so inputs are preserved (maybe rotated) and no direction blows up or shrinks to 0. A heavy-tailed spectrum is the failure case. Stacked ReLU layers spread the spectrum with depth, while tanh or erf with orthogonal weights keep it near 1. This is what lets 10,000-layer plain networks train.

## Key Points from Sources

- **cs312 Lecture 11**

## Related Concepts

- [[Jacobian]] (related to) — Defined on the Jacobian spectrum
- [[Orthogonal Initialization]] (related to) — Orthogonal weights keep the linear Jacobian at 1
- [[Skipless Transformer]] (enables) — Same end-to-end control applied to attention
