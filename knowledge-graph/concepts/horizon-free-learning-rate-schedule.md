---
aliases: ["WSqD"]
tags: [learning-rate-schedule, scaling-laws]
type: concept
first_seen: cs312/08
sources:
  - course: cs312
    lecture: "08"
    timestamps: ["50:17", "50:37"]
---
# Horizon-Free Learning Rate Schedule

A schedule whose stable phase slowly lowers the peak learning rate (roughly like $1/\sqrt{\text{step}}$ on the slides), since the best LR falls with a larger token budget, with sharp anneals at the end. One run then approximates a tuned peak LR at each horizon, which may be slightly better than MiniCPM-style WSD.

## Key Points from Sources

- **cs312 Lecture 08**

## Related Concepts

- [[Warmup-Stable-Decay Schedule]] (related to) — Variant with a decaying stable phase
- [[Learning Rate Schedule]] (part of) — A schedule family
