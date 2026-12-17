---
aliases: ["Weight Interpolation"]
tags: [weight-averaging, fine-tuning, optimization, averaging, reinforcement-learning]
type: concept
first_seen: cs312/08
sources:
  - course: cs312
    lecture: "08"
    timestamps: ["04:47", "08:28", "11:07", "16:23"]
  - course: cs312
    lecture: "10"
    timestamps: ["00:43", "02:05", "03:09"]
  - course: cs312
    lecture: "20"
    timestamps: []
---
# Weight Averaging

Averaging the parameters of several models, $\theta = (1-\alpha)\theta_A + \alpha\theta_B$. If the models share a basin, the average sits closer to the bottom and beats the endpoints, so it doubles as a test for a shared basin. It works for fine-tunes, for a fine-tune with its initialization (WiSE-FT), and for forked runs, but not for independent pre-training runs. Unlike ensembling, it costs no extra inference compute.

## Key Points from Sources

- **cs312 Lecture 08**
- **cs312 Lecture 10**
- **cs312 Lecture 20**

## Related Concepts

- [[Model Soups]] (part of) — Soups apply averaging across many fine-tunes
- [[Model Ensembling]] (contrasts with) — Ensembling averages predictions and works across basins
- [[Polyak Averaging]] (related to) — Averaging within one trajectory; WiSE-FT shows the gains differ
- [[Linear Mode Connectivity]] (prerequisite for) — Needs connected endpoints
- [[Exponential Moving Average of Weights]] (related to) — Both average weights to imitate LR decay
- [[Prediction Ensembling]] (contrasts with) — Averages weights instead of outputs
- [[Linear Mode Connectivity]] (enabled by) — It worked because there was no barrier
