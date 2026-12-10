---
aliases: ["mHC", "Manifold Hyper-Connections"]
tags: [architecture, residual, stability]
type: concept
first_seen: cs312/11
sources:
  - course: cs312
    lecture: "11"
    timestamps: ["01:15:36", "01:16:16", "01:16:39", "01:17:03", "01:17:52"]
---
# Manifold-Constrained Hyper-Connections

DeepSeek's fix for hyper-connections. With long training, unconstrained mixing weights become uneven and the gradient gain per layer drifts. mHC limits the mixing to doubly stochastic matrices (rows and columns sum to 1), which have an eigenvalue of 1, so at least one path always carries signal. Signal gain stays near 1, loss improves at many compute levels, and it is used in DeepSeek V4.

## Key Points from Sources

- **cs312 Lecture 11**

## Related Concepts

- [[Hyper-Connections]] (part of) — A constrained version of hyper-connections
- [[Signal Propagation Theory]] (related to) — Works well while not being pure identity
