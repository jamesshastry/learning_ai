---
aliases: ["Residual Networks Behave Like Ensembles of Shallow Networks"]
tags: [resnet, interpretability, depth]
type: concept
first_seen: cs312/11
sources:
  - course: cs312
    lecture: "11"
    timestamps: []
---
# Ensemble of Short Paths View

A ResNet can be unraveled into $2^n$ paths whose lengths follow a binomial distribution. Gradient magnitude decays quickly with path length, so most of the gradient flows through short paths of about 5-15 blocks. Deleting a single block therefore barely hurts, unlike a plain VGG network.

## Key Points from Sources

- **cs312 Lecture 11**

## Related Concepts

- [[Residual Connection]] (related to) — Explains behavior of networks with identity shortcuts
- [[Curse of Depth]] (related to) — Both show that many layers contribute little
