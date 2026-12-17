---
aliases: []
tags: [hyperparameters, scaling, optimization, reinforcement-learning, batch-size]
type: concept
first_seen: cs312/03
sources:
  - course: cs312
    lecture: "03"
    timestamps: ["16:26", "17:36", "18:11", "19:42", "20:10", "21:14"]
  - course: cs312
    lecture: "20"
    timestamps: []
---
# Learning Rate and Batch Size Surface

The map from learning rate and batch size to terminal loss, studied at scale in StepFun's paper. In log learning rate it is roughly quadratic, and the optimal learning rate shifts with batch size, model size and dataset size. Optimal batch size depends mainly on dataset size, while optimal LR depends on both model and data size.

## Key Points from Sources

- **cs312 Lecture 03**
- **cs312 Lecture 20**

## Related Concepts

- [[Learning Rate]] (uses) — Sweeps over LR on a log axis give a convex, quadratic-ish curve
- [[Scaling Law Pitfalls]] (related to) — Optimal hyperparameters move with scale, complicating scaling fits
- [[Learning Rate Transfer]] (prerequisite for) — Motivates finding rules so small-scale tuning transfers up
- [[Hyperparameter Tuning]] (part of) — Tuning the two together won the final ranking
- [[Learning Rate]] (related to) — A bigger batch allowed a bigger stable rate
