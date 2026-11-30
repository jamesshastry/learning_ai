---
aliases: ["Task Vectors"]
tags: [fine-tuning, weight-averaging]
type: concept
first_seen: cs312/08
sources:
  - course: cs312
    lecture: "08"
    timestamps: []
---
# Task Arithmetic

Fine-tuning weight differences (task vectors) can be combined by addition and subtraction because the space around fine-tuning is well-behaved. Negating a task vector removes the capability fine-tuning introduced.

## Key Points from Sources

- **cs312 Lecture 08**

## Related Concepts

- [[Weight Averaging]] (related to) — Same locally linear weight-space structure
- [[Mode Connectivity]] (uses) — Relies on well-behaved weight space near the initialization
