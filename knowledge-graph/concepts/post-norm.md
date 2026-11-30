---
aliases: ["post-layer normalization", "post-LN"]
tags: [architecture, normalization, stability]
type: concept
first_seen: cs312/13
sources:
  - course: cs312
    lecture: "13"
    timestamps: []
---
# Post-Norm

A block of the form $x' = N(x + F(x))$ that normalizes after the residual addition. It keeps activation RMS flat at 1 by construction, but every normalization rescales gradients flowing to earlier layers, so earlier layers get smaller gradients. It hurts Transformer training compared with pre-norm.

## Key Points from Sources

- **cs312 Lecture 13**

## Related Concepts

- [[Pre-Norm]] (contrasts with) — Pre-norm keeps an unscaled identity pathway to early layers
- [[Layer Normalization]] (uses) — The normalizer N applied after the residual add
