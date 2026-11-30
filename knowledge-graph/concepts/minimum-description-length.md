---
aliases: ["MDL Principle"]
tags: [regularization, compression, generalization]
type: concept
first_seen: cs312/17
sources:
  - course: cs312
    lecture: "17"
    timestamps: []
---
# Minimum Description Length

Choose the hypothesis minimizing loss plus description length, MDL(h) = H(P,Q_h) + K(Q_h). It is the computable form of Solomonoff induction and equals regularization. Weight decay is one instance, where the parameter norm plays the role of description length.

## Key Points from Sources

- **cs312 Lecture 17**

## Related Concepts

- [[Regularization]] (related to) — Same recipe with description length as the penalty
- [[Sharpness]] (related to) — Flat minima need fewer bits to specify
- [[Layer Looping]] (enables) — Motivates maximizing runtime at fixed description length
