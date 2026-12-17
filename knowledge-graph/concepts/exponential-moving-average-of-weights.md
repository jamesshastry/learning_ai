---
aliases: ["Weight EMA", "EMA"]
tags: [optimization, averaging, lr-schedule, generalization, reinforcement-learning]
type: concept
first_seen: cs312/10
sources:
  - course: cs312
    lecture: "10"
    timestamps: ["07:48", "08:13", "08:37", "09:51"]
  - course: cs312
    lecture: "18"
    timestamps: []
  - course: cs312
    lecture: "20"
    timestamps: []
---
# Exponential Moving Average of Weights

An evaluation-only moving average of the parameters (decay .999, window about 1,000 updates). At constant LR it closes part of the gap to linear decay (about 73% in A3), but it cannot fix an LR that is too high, so the LR ranking stays the same. With a cooldown, EMA stays competitive almost to the end and is slightly worse only when the cooldown nearly finishes.

## Key Points from Sources

- **cs312 Lecture 10**
- **cs312 Lecture 18**
- **cs312 Lecture 20**

## Related Concepts

- [[Polyak Averaging]] (related to) — Same idea of averaging iterates
- [[Annealing Area]] (contrasts with) — A real cooldown is still best at the very end
- [[Sharpness]] (related to) — Flattest of constant, linear decay and EMA
- [[Warmup-Stable-Decay Schedule]] (contrasts with) — A more effective way of scheduling optimization
- [[Weight Averaging]] (part of) — A running average over one run
- [[Learning Rate]] (related to) — Noisier raw weights still gained nothing from EMA
