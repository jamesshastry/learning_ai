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
    timestamps: ["42:16", "43:12", "49:27", "49:58"]
  - course: cs312
    lecture: "18"
    timestamps: []
---
# Warmup-Stable-Decay Schedule

A schedule with warmup, a long constant-LR phase, and a decay phase. The loss stays high until the decay, then drops, matching linear decay in total progress. MiniCPM branches short cooldowns off one stable phase to measure many token horizons, but since the best LR depends on horizon, a shared constant LR leaves performance on the table.

## Key Points from Sources

- **cs312 Lecture 04**
- **cs312 Lecture 08**
- **cs312 Lecture 18**

## Related Concepts

- [[River Valley Loss Landscape]] (related to) — Wen et al. 2024 explanation for the shape
- [[Learning Rate]] (uses) — The optimal LR can differ from linear or cosine schedules
- [[Horizon-Free Learning Rate Schedule]] (contrasts with) — Fixes the shared-peak-LR regret
- [[Polyak Averaging]] (contrasts with) — Other way to estimate multi-horizon performance
- [[Sharpness]] (related to) — Higher LR lowers sharpness and overfitting
