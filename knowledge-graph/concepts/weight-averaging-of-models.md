---
aliases: ["WARM", "Weight Averaged Reward Models"]
tags: [robustness, optimization]
type: concept
first_seen: cs234/09
sources:
  - course: cs234
    lecture: "09"
    timestamps: ["1:05:29", "1:05:46", "1:08:28"]
---
# Weight Averaging of Models

Averaging the weights of several trained models (reward models in WARM, or DPO checkpoints) rather than keeping an ensemble, which empirically improves robustness against over-optimization. The guests liken it to Polyak-averaged target networks in DQN.

## Key Points from Sources

- **cs234 Lecture 09**

## Related Concepts

- [[Reward Model Over-Optimization]] (related to) — Proposed mitigation
- [[Reward Model]] (related to) — WARM applies it to reward models
