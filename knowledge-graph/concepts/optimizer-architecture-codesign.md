---
aliases: ["architecture-optimizer co-evolution"]
tags: [optimization, architecture, design]
type: concept
first_seen: cs312/05
sources:
  - course: cs312
    lecture: "05"
    timestamps: ["15:11", "18:26", "19:12"]
---
# Optimizer-Architecture Codesign

Deep-learning optimizers only need to work on neural networks, so architectures (residual connections, layer norm) are designed to be easy for first-order methods, and optimizers (sphere updates, block preconditioners, Hyperball) exploit their structure. The two evolve together, so classical convex guarantees are not the guide.

## Key Points from Sources

- **cs312 Lecture 05**

## Related Concepts

- [[Hyperball Optimizer]] (example of) — Extreme case that exploits layer-norm structure
- [[Scale Invariance]] (uses) — Optimizer exploits the invariance
