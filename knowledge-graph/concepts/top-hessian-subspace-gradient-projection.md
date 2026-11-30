---
aliases: []
tags: [loss-landscape, optimization, adam]
type: concept
first_seen: cs312/10
sources:
  - course: cs312
    lecture: "10"
    timestamps: []
---
# Top Hessian Subspace Gradient Projection

Removing the top-k Hessian eigenspace component from each update costs nothing under SGDM, and keeping only it makes no progress because those directions are small. Fed to AdamW, the tiny top-10 component makes the loss blow up from 3.32 to 6.86.

## Key Points from Sources

- **cs312 Lecture 10**

## Related Concepts

- [[Adam Optimizer]] (uses) — Second-moment normalization amplifies the tiny gradient
- [[Edge of Stability]] (related to) — Top eigenspace is where sharpness lives
