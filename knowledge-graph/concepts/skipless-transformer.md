---
aliases: ["skipless E-SPA"]
tags: [transformers, initialization, attention]
type: concept
first_seen: cs312/11
sources:
  - course: cs312
    lecture: "11"
    timestamps: []
---
# Skipless Transformer

A transformer without skip connections. Attention is contractive and collapses token correlations to 1, but initializing $A_l=L_lL_{l-1}^{-1}$ from Cholesky factors of a target kernel makes the product telescope. A 36-block model goes from loss about 7.5 to 2.79 on WikiText-103, about 5x slower than Pre-LN.

## Key Points from Sources

- **cs312 Lecture 11**

## Related Concepts

- [[Dynamical Isometry]] (uses) — Controls the end-to-end map at init
- [[Self-Attention]] (uses) — Attention matrices set via Cholesky factors
