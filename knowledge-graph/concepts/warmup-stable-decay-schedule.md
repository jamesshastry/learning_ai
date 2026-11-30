---
aliases: ["WSD schedule", "WSD", "WSD Schedule"]
tags: [optimization, learning-rate-schedule, pre-training, lr-schedule]
type: concept
first_seen: cs312/04
sources:
  - course: cs312
    lecture: "04"
    timestamps: ["11:56", "12:44", "13:46"]
  - course: cs312
    lecture: "08"
    timestamps: []
  - course: cs312
    lecture: "18"
    timestamps: []
---
# Warmup-Stable-Decay Schedule

A schedule with warmup, a long constant-LR phase, and a decay phase. MiniCPM branches several decay phases off one stable phase to cover multiple token horizons, but a shared peak LR incurs regret since optimal LR depends on horizon. Horizon-free schedules such as WSqD decay the peak LR roughly as inverse square root of step.

## Key Points from Sources

- **cs312 Lecture 04**
- **cs312 Lecture 08**
- **cs312 Lecture 18**

## Related Concepts

- [[River Valley Loss Landscape]] (related to) — Wen et al. 2024 explanation for the shape
- [[Learning Rate]] (uses) — The optimal LR can differ from linear or cosine schedules
- [[River Valley Loss Landscape]] (example of) — Decay phase drops into the river
- [[Polyak Averaging]] (contrasts with) — Alternative way to estimate multi-horizon performance
- [[Sharpness]] (related to) — Higher LR lowers sharpness and overfitting
