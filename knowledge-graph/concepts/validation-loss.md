---
aliases: ["Held-Out Loss"]
tags: [evaluation, pre-training]
type: concept
first_seen: cs312/01
sources:
  - course: cs312
    lecture: "01"
    timestamps: ["38:15", "38:32", "39:09"]
---
# Validation Loss

The loss measured on held-out data after training on a training set. It is the course's main metric because it is low-noise and predictive of the downstream behavior of a pre-trained model, which supports clean science even if only the loss is tracked.

## Key Points from Sources

- **cs312 Lecture 01**

## Related Concepts

- [[Cross-Entropy Loss]] (uses) — The quantity measured on held-out data
- [[Scaling Laws]] (enables) — Its smoothness is what makes extrapolation possible
