---
aliases: []
tags: [optimization, adaptive-optimizers, sharpness]
type: concept
first_seen: cs312/09
sources:
  - course: cs312
    lecture: "09"
    timestamps: ["38:09", "38:30", "45:05"]
---
# Effective Sharpness

For Scalar RMSProp, the quantity $\eta S/\sqrt{\nu}$, where $\nu$ is the EMA of squared gradient norms. The real step size is $\eta/\sqrt{\nu}$, so this is what controls stability. It settles at 2 while raw sharpness keeps growing. For full RMSProp the same idea applies to the eigenvalues of the preconditioned Hessian.

## Key Points from Sources

- **cs312 Lecture 09**

## Related Concepts

- [[Scalar RMSProp]] (part of) — Defined through its second-moment normalization
- [[Edge of Stability]] (related to) — Adaptive version of the 2/eta threshold
