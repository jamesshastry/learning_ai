---
aliases: ["data-scaling analysis"]
tags: [evaluation, scaling]
type: concept
first_seen: cs224r/10
sources:
  - course: cs224r
    lecture: "10"
    timestamps: ["13:02", "23:21"]
---
# Data Scaling Analysis

Comparing training methods by how test error falls as the number of questions (or retained correct solutions) grows, often summarized by a fitted power-law exponent. SFT on human data has a tiny exponent, around D^-0.05 to D^-0.15, and the goal is to push the curve down and left.

## Key Points from Sources

- **cs224r Lecture 10**

## Related Concepts

- [[Rejection Fine-Tuning]] (related to) — RFT shifts the curve by about 2x
- [[Step-Level DPO]] (related to) — Per-step offline RL shifts it by about 8x
