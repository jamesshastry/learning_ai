---
aliases: ["Percentile Behavior Cloning", "Top-k Behavior Cloning"]
tags: [offline-rl, imitation-learning]
type: concept
first_seen: cs224r/07
sources:
  - course: cs224r
    lecture: "07"
    timestamps: ["30:09", "31:47"]
---
# Filtered Behavior Cloning

Rank trajectories by return, keep those above a threshold such as the top 30 percent, and maximize the log-likelihood of their actions with standard imitation. It is a primitive but strong baseline for offline RL. It cannot stitch because bad trajectories are removed entirely.

## Key Points from Sources

- **cs224r Lecture 07**

## Related Concepts

- [[Advantage-Weighted Regression]] (related to) — Replaces hard filtering with soft advantage weights
- [[Imitation Learning]] (example of) — Standard maximum-likelihood imitation on a filtered set
