---
aliases: []
tags: [theory, initialization, jacobian]
type: concept
first_seen: cs312/11
sources:
  - course: cs312
    lecture: "11"
    timestamps: []
---
# Dynamical Isometry

Keeping the singular values of the end-to-end Jacobian near 1 so gradients neither vanish nor explode through depth. Orthogonal weights achieve it in linear settings, and tanh (with a linear region) preserves it better than ReLU. Together with critical variances it allows 10,000-layer plain networks.

## Key Points from Sources

- **cs312 Lecture 11**

## Related Concepts

- [[Jacobian]] (uses) — Condition is on the Jacobian spectrum
- [[Weight Initialization]] (related to) — Achieved by orthogonal initialization
- [[Skipless Transformer]] (enables) — Same Jacobian-tracking idea applied to attention
