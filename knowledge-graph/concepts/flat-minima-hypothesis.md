---
aliases: ["flat minima generalize better"]
tags: [generalization, sharpness]
type: concept
first_seen: cs312/09
sources:
  - course: cs312
    lecture: "09"
    timestamps: ["58:39", "59:35", "01:01:16"]
---
# Flat Minima Hypothesis

The old belief that flatter minima generalize better, because a small shift between train and test loss surfaces costs less at a flat minimum. "Fantastic Generalization Measures" finds sharpness the most promising measure, but other papers find weak or negative correlation, and sharpness changes under reparameterization of the same function.

## Key Points from Sources

- **cs312 Lecture 09**

## Related Concepts

- [[Sharpness]] (related to) — Links generalization to curvature at the minimum
- [[Sharpness-Aware Minimization]] (prerequisite for) — Motivates seeking flat minima
