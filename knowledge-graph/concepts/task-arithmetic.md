---
aliases: ["Task Vectors"]
tags: [fine-tuning, weight-averaging]
type: concept
first_seen: cs312/08
sources:
  - course: cs312
    lecture: "08"
    timestamps: ["18:24", "19:12", "19:30"]
---
# Task Arithmetic

Fine-tuning weight deltas (task vectors) can be added, negated, or combined like analogies, because the weight space around fine-tuning is almost linear. Negating a task vector hurts the target task while barely hurting a control task. One use is to fine-tune on unsafe data and subtract that vector to make a model safer.

## Key Points from Sources

- **cs312 Lecture 08**

## Related Concepts

- [[Weight Averaging]] (related to) — Same near-linear weight-space structure
- [[Mode Connectivity]] (related to) — Relies on the well-behaved region near the pre-trained model
