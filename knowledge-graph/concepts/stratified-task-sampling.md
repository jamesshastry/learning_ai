---
aliases: ["stratified minibatches"]
tags: [multi-task, optimization]
type: concept
first_seen: cs224r/12
sources:
  - course: cs224r
    lecture: "12"
    timestamps: ["46:39", "47:28", "47:55"]
---
# Stratified Task Sampling

Build each minibatch with an equal share (1/n) of data from each of the n tasks, rather than letting one task dominate, which gives lower-variance gradients across steps. Per-task normalization of states and actions is a related useful practice.

## Key Points from Sources

- **cs224r Lecture 12**

## Related Concepts

- [[Multi-Task Imitation Learning]] (component of) — Standard trick in multi-task training
