---
aliases: []
tags: [optimization, planning]
type: concept
first_seen: cs224r/11
sources:
  - course: cs224r
    lecture: "11"
    timestamps: ["33:45", "37:06", "43:41"]
---
# Sampling-Based Optimization

Optimization that evaluates many sampled candidates and uses their values rather than gradients. It parallelizes easily and handles discrete or non-differentiable objectives, but scales poorly with dimensionality, which for planning is action dimension times horizon. Random shooting and the cross-entropy method are examples.

## Key Points from Sources

- **cs224r Lecture 11**

## Related Concepts

- [[Random Shooting]] (composes) — Simplest one-round version
- [[Cross-Entropy Method]] (composes) — Iterative refinement version
