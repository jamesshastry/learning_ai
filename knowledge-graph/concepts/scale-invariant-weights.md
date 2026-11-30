---
aliases: []
tags: [normalization, theory]
type: concept
first_seen: cs312/04
sources:
  - course: cs312
    lecture: "04"
    timestamps: ["23:00", "24:19"]
---
# Scale-Invariant Weights

In pre-norm networks most layers satisfy $f(cw)=f(w)$, so changing the weight scale does not change the loss. The gradient is then orthogonal to the weights and each step increases the norm, so weight decay is needed to bring it back (van Laarhoven 2017).

## Key Points from Sources

- **cs312 Lecture 04**

## Related Concepts

- [[Parameter Norm Dynamics]] (enables) — Explains why the norm drifts upward
