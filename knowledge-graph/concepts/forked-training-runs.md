---
aliases: ["Spawn Epoch"]
tags: [mode-connectivity, pre-training]
type: concept
first_seen: cs312/08
sources:
  - course: cs312
    lecture: "08"
    timestamps: ["22:29", "23:01", "23:31"]
---
# Forked Training Runs

One joint training run is split into two runs at a spawn point. Spawning at the start is like independent pre-training, and spawning at the end is like fine-tuning. Fort et al. find the forks become averageable very early in training, so only the chaotic start sends runs to different basins. The assignment measures how much shared training d8 needs.

## Key Points from Sources

- **cs312 Lecture 08**

## Related Concepts

- [[Mode Connectivity]] (enables) — Shared early training puts runs in one basin
- [[Run-to-Run Seed Variance]] (related to) — The chaotic start that separates runs
