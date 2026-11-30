---
aliases: []
tags: [training-dynamics, norms, weight-decay]
type: concept
first_seen: cs312/04
sources:
  - course: cs312
    lecture: "04"
    timestamps: ["20:05", "23:07", "24:14"]
---
# Parameter Norm Dynamics

How the global parameter norm evolves over training. With pre-norm layers the gradient is orthogonal to the weights, so every update grows the norm, faster with a larger LR. Lower LR and weight decay slow that growth and, together, can shrink the norm; the gradient norm did not double in the course setup.

## Key Points from Sources

- **cs312 Lecture 04**

## Related Concepts

- [[Weight Decay]] (related to) — Pulls the norm back toward zero
- [[Scale-Invariant Weights]] (uses) — Orthogonal gradients cause the drift
