---
aliases: ["Robust Fine-Tuning", "Weight-Space Ensembles for Fine-Tuning"]
tags: [weight-averaging, fine-tuning]
type: concept
first_seen: cs312/08
sources:
  - course: cs312
    lecture: "08"
    timestamps: ["46:21", "47:06", "01:13:03"]
---
# WiSE-FT

Averaging a fine-tuned model with its pre-trained initialization, $\theta_\lambda = (1-\lambda)\theta_0 + \lambda\theta_{ft}$. Sweeping lambda traces a curve that improves both in-distribution and out-of-distribution accuracy. EMA during fine-tuning helps less than this, and averaging the EMA model with the initialization helps more, so basins explain something the river valley does not.

## Key Points from Sources

- **cs312 Lecture 08**

## Related Concepts

- [[Weight Averaging]] (related to) — Averaging endpoint with initialization
- [[Exponential Moving Average of Weights]] (contrasts with) — EMA does not reach the full WiSE-FT gain
- [[River Valley Loss Landscape]] (contrasts with) — Evidence the basin and river valley models differ
