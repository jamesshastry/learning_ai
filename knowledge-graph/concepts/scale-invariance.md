---
aliases: ["norm invariance", "scale-invariant loss"]
tags: [normalization, invariance, optimization]
type: concept
first_seen: cs312/05
sources:
  - course: cs312
    lecture: "05"
    timestamps: ["56:11", "56:59", "01:03:12"]
---
# Scale Invariance

Normalization layers such as RMSNorm nearly erase the scale of their input, so the loss does not depend on the scale of the preceding weight matrix. Most transformer weights (residual, QK, MLP, attention) are close to invariant. The output head and the norm gains are not, since they control confidence and output scale.

## Key Points from Sources

- **cs312 Lecture 05**

## Related Concepts

- [[RMS Norm]] (uses) — Source of the invariance
- [[Weight Norm Equilibrium]] (prerequisite for) — Tangent gradients make the norm drift
