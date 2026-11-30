---
aliases: ["L2 decay", "L2 weight decay"]
tags: [optimization, regularization, weight-decay, hyperparameters]
type: concept
first_seen: cs312/02
sources:
  - course: cs312
    lecture: "02"
    timestamps: []
  - course: cs312
    lecture: "04"
    timestamps: ["20:38", "23:51", "24:34"]
  - course: cs312
    lecture: "05"
    timestamps: ["57:49", "01:07:41", "01:16:47"]
  - course: cs312
    lecture: "06"
    timestamps: ["01:00:31", "01:00:38"]
  - course: cs312
    lecture: "07"
    timestamps: ["05:33", "18:02", "18:24"]
  - course: cs312
    lecture: "16"
    timestamps: []
---
# Weight Decay

A norm penalty on weights. In the epoched, over-parameterized 200M-token setting the best value rose with model size (0.8 at 150M to 3.2 at 600M and 1.4B), over 30x the standard 0.1. The lecture also asks whether it truly regularizes or merely controls optimization speed through the weight norm.

## Key Points from Sources

- **cs312 Lecture 02**
- **cs312 Lecture 04**
- **cs312 Lecture 05**
- **cs312 Lecture 06**
- **cs312 Lecture 07**
- **cs312 Lecture 16**

## Related Concepts

- [[Regularization]] (example of) — One of several motivations given
- [[Adam Optimizer]] (part of) — AdamW update
- [[Parameter Norm Dynamics]] (component of) — Counterbalances norm drift
- [[Weight Norm Equilibrium]] (enables) — Balances the norm growth from tangent steps
- [[Effective Learning Rate]] (enables) — Controls the effective LR through the norm
- [[Muon Update RMS Matching]] (component of) — First of Kimi's patches
- [[Learning Rate Weight Decay Product]] (component of) — One factor of the product held fixed
- [[Large-Batch Hyperparameter Scaling]] (enables) — The preferred knob to scale at large batch
- [[Regularized Parameter Scaling]] (enables) — Heavy weight decay yields the clean power law
- [[Learning Rate]] (related to) — Tuned jointly with learning rate and epochs
