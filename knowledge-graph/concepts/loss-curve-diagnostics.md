---
aliases: []
tags: [debugging, diagnostics, learning-rate-schedule]
type: concept
first_seen: cs312/03
sources:
  - course: cs312
    lecture: "03"
    timestamps: ["58:56", "59:16", "01:00:32", "01:01:41", "01:02:27"]
---
# Loss Curve Diagnostics

Reading loss curves as the first-line health check. Pre-training curves are low-noise, so anomalies are easy to spot, unlike noisy RL reward curves. The learning rate schedule leaves clear imprints: aggressive annealing drops the loss quickly, a late sharp decay causes a cliff, and cyclic schedules produce matching dips and rises.

## Key Points from Sources

- **cs312 Lecture 03**

## Related Concepts

- [[Learning Rate]] (uses) — The schedule is the reliable lever on curve shape
- [[Activation and Cotangent Monitoring]] (related to) — External signal complemented by internal statistics
