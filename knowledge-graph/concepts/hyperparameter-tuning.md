---
aliases: ["layer sizing"]
tags: [experimental-methodology, optimization, hyperparameters, baselines, rules-of-thumb, neural-networks]
type: concept
first_seen: cs312/03
sources:
  - course: cs312
    lecture: "03"
    timestamps: ["05:35", "08:02", "14:27", "15:24", "24:21"]
  - course: cs312
    lecture: "20"
    timestamps: []
  - course: scientific-computing
    lecture: "29"
    timestamps: ["05:31"]
---
# Hyperparameter Tuning

Choosing the settings that are not learned from data (optimizer, learning rate, architecture choices, batch size) so that comparisons are fair. The lecture argues it is intellectually boring but empirically decisive, and that learning rate is the one to tune if you can tune only one. Search is feasible only because good defaults exist and most hyperparameters decouple.

## Key Points from Sources

- **cs312 Lecture 03**
- **cs312 Lecture 20**
- **scientific-computing Lecture 29**

## Related Concepts

- [[Hyperparameter Attribution Problem]] (related to) — Tuning the baseline is what makes outcomes attributable to your idea
- [[Learning Rate and Batch Size Surface]] (uses) — The StepFun study is the worked example of a tuning investigation
- [[Vmap Hyperparameter Batching]] (enables) — Makes large grids over small models cheap
- [[Learning Rate]] (uses) — The single most important hyperparameter
- [[Learning Rate and Batch Size Surface]] (composes) — The winning package tuned both together
- [[Mental Model]] (related to) — The course warns that mental models are often wrong
- [[Neural Network]] (related to) — Determines the architecture of the network before and during training.
