---
aliases: ["post-layer normalization", "post-LN"]
tags: [architecture, normalization, stability]
type: concept
first_seen: cs312/13
sources:
  - course: cs312
    lecture: "13"
    timestamps: ["00:45", "03:11", "06:01"]
---
# Post-Norm

A block of the form $x' = N(x + F(x))$ that normalizes after the residual add. It pins activation norm at exactly 1 at every layer by definition. Each norm shrinks a grown output, and in the backward pass these shrink factors multiply, so the earliest layers get the smallest gradients. It hurts Transformers a lot and barely affects a tanh RNN.

## Key Points from Sources

- **cs312 Lecture 13**

## Related Concepts

- [[Pre-Norm]] (contrasts with) — Pre-norm keeps an unscaled identity path to early layers
- [[Layer Normalization]] (related to) — The normalizer N applied after the residual add
