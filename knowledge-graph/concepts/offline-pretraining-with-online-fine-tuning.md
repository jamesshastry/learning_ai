---
aliases: ["Offline-to-Online RL"]
tags: [offline-rl, reinforcement-learning]
type: concept
first_seen: cs224r/07
sources:
  - course: cs224r
    lecture: "07"
    timestamps: ["12:36", "1:07:09"]
---
# Offline Pretraining with Online Fine-Tuning

Training a policy on an existing offline dataset and then improving it with additional online data collection, for example a driving policy refined with a safety driver. The lecture singles out IQL as the most performant choice for this setting. If online data is added, the expectile lambda may move toward 0.5.

## Key Points from Sources

- **cs224r Lecture 07**

## Related Concepts

- [[Implicit Q-Learning]] (uses) — Recommended algorithm for this setting
- [[Offline Reinforcement Learning]] (related to) — Blends offline and online RL
