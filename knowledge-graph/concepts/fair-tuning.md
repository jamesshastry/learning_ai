---
aliases: ["fair()"]
tags: [optimization, depth, learning-rate]
type: concept
first_seen: cs312/20
sources:
  - course: cs312
    lecture: "20"
    timestamps: []
---
# fair() Tuning

Tuning that adapts the learning rate as residual blocks get larger. A depth-8 policy at width 64 had a mean of 1,299 with fair() and 756 without it, where the control kept a fixed learning rate of 3e-5.

## Key Points from Sources

- **cs312 Lecture 20**

## Related Concepts

- [[Effective Learning Rate]] (related to) — It keeps the real step size from growing with depth
- [[Hyperparameter Tuning]] (example of) — The tuned control beat the fixed default
