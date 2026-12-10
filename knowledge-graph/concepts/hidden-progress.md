---
aliases: []
tags: [river-valley, learning-rate-schedule]
type: concept
first_seen: cs312/08
sources:
  - course: cs312
    lecture: "08"
    timestamps: ["42:41", "48:59", "51:45", "52:02"]
---
# Hidden Progress

Progress along the river direction made during high-learning-rate training that the current iterate does not show. WSD checkpoints at high LR look almost flat, but each one cooled down is better than the last. Annealing or averaging reveals it.

## Key Points from Sources

- **cs312 Lecture 08**

## Related Concepts

- [[River Valley Loss Landscape]] (part of) — Prediction of the river valley model
- [[Warmup-Stable-Decay Schedule]] (related to) — WSD's late loss drop is the revealed progress
