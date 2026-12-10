---
aliases: ["norm drift equilibrium"]
tags: [optimization, norms, weight-decay, normalization]
type: concept
first_seen: cs312/05
sources:
  - course: cs312
    lecture: "05"
    timestamps: ["57:36", "58:51", "01:02:45"]
  - course: cs312
    lecture: "10"
    timestamps: ["05:11", "05:28"]
---
# Weight Norm Equilibrium

For scale-invariant weights, gradient steps are tangent to the sphere and so grow the norm, and a higher learning rate grows it more. Weight decay pulls the norm back, and the balance gives an equilibrium norm that depends on the learning rate and weight decay (about $(\eta/2\lambda)^{1/4}$ times a gradient factor in the toy problem). Without weight decay the norm keeps growing.

## Key Points from Sources

- **cs312 Lecture 05**
- **cs312 Lecture 10**

## Related Concepts

- [[Scale Invariance]] (uses) — Rests on tangent gradients
- [[Effective Learning Rate]] (enables) — Norm changes the effective step
- [[Learning Rate Transient Timescale]] (related to) — Sets how fast the norm moves toward the new equilibrium
- [[Implicit Cooldown]] (enables) — A larger norm lowers the effective LR
- [[Weight Decay and Sharpness]] (related to) — Norm shrinkage compensated by norm gains
