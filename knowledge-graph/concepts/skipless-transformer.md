---
aliases: ["skipless E-SPA", "E-SPA"]
tags: [transformers, initialization, attention]
type: concept
first_seen: cs312/11
sources:
  - course: cs312
    lecture: "11"
    timestamps: ["01:01:13", "01:09:45", "01:10:23", "01:10:50"]
---
# Skipless Transformer

A transformer with no skip connections. E-SPA picks a target end-to-end token-mixing pattern and factors it into per-layer attention matrices (via Cholesky factors, $A_l=L_lL_{l-1}^{-1}$, so the product telescopes). The target used to be identity; here it is a chosen mixing pattern. It trains to non-trivial loss but is much worse and slower than a normal transformer.

## Key Points from Sources

- **cs312 Lecture 11**

## Related Concepts

- [[Dynamical Isometry]] (related to) — Controls the end-to-end map at init
- [[Attention Rank Collapse]] (contrasts with) — Designed to avoid token collapse
