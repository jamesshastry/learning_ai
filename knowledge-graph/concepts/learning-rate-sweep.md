---
aliases: ["LR Sweep"]
tags: [hyperparameters, experiment-design]
type: concept
first_seen: cs312/01
sources:
  - course: cs312
    lecture: "01"
    timestamps: ["48:41", "49:24", "59:46"]
---
# Learning Rate Sweep

Training the same recipe at several learning rates and plotting final loss against learning rate to find the best one. In the default setting the optimum is near $3\times10^{-3}$ at loss about 2.93, and spacing values by about 3x gives a readable curve. Repeating it across depths shows how the optimal rate scales.

## Key Points from Sources

- **cs312 Lecture 01**

## Related Concepts

- [[Learning Rate]] (uses) — Sweeps the primary hyperparameter
- [[Hyperparameter Tuning]] (example of) — The simplest instance of tuning
