---
aliases: []
tags: [self-supervised, data]
type: concept
first_seen: cs312/17
sources:
  - course: cs312
    lecture: "17"
    timestamps: []
---
# Spectral Contrastive Loss

A SimCLR-variant objective that upweights similarity of same-source pairs and downweights different ones. Its minimizer equals, up to normalization, the low-rank approximation of the augmentation-defined similarity graph (HaoChen et al. 2022). So augmentation implicitly performs spectral clustering.

## Key Points from Sources

- **cs312 Lecture 17**

## Related Concepts

- [[Data Augmentation]] (related to) — Explains the structure augmentation induces
