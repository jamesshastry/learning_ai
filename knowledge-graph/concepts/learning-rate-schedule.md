---
aliases: ["LR schedule"]
tags: [optimization, hyperparameters]
type: concept
first_seen: cs312/02
sources:
  - course: cs312
    lecture: "02"
    timestamps: []
---
# Learning Rate Schedule

The learning rate as a function of training progress. The default warms up for the first 1% of steps to peak 0.003 and decays linearly; cosine decay and warmup-stable-decay (WSD) are alternatives. The schedule is tied to the total step budget.

## Key Points from Sources

- **cs312 Lecture 02**

## Related Concepts

- [[Learning Rate]] (component of) — Controls its value over time
- [[Adam Optimizer]] (related to) — Scales the Adam update
