---
aliases: ["Weight EMA", "EMA"]
tags: [optimization, averaging, lr-schedule, generalization]
type: concept
first_seen: cs312/10
sources:
  - course: cs312
    lecture: "10"
    timestamps: []
  - course: cs312
    lecture: "18"
    timestamps: []
---
# Exponential Moving Average of Weights

An evaluation-only moving average of parameters (decay .999, window about 1,000 updates). At constant LR it closes about 73% of the gap to linear decay, but it cannot rescue a too-high LR. With decay to zero it only slightly hurts at the very end, and decay is generally more effective.

## Key Points from Sources

- **cs312 Lecture 10**
- **cs312 Lecture 18**

## Related Concepts

- [[Polyak Averaging]] (related to) — Same idea of averaging iterates
- [[Annealing Area]] (contrasts with) — Decay is generally more effective than EMA
- [[Sharpness]] (related to) — Flattest of constant, linear decay and EMA
- [[Warmup-Stable-Decay Schedule]] (contrasts with) — A more effective way of scheduling optimization
