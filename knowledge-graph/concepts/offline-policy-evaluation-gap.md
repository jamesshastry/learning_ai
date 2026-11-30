---
aliases: ["lack of offline RL metrics"]
tags: [evaluation, open-problems]
type: concept
first_seen: cs224r/18
sources:
  - course: cs224r
    lecture: "18"
    timestamps: ["29:04", "29:37", "31:45"]
---
# Offline Policy Evaluation Gap

Unlike supervised learning with held-out validation accuracy, RL has no reliable offline metric, because data comes from a different policy than the one learned and its visited states are unknown. Generalists make it worse by needing evaluation under many conditions. Open goals are offline metrics that at least rule out bad models and representative scenarios for online evaluation.

## Key Points from Sources

- **cs224r Lecture 18**

## Related Concepts

- [[Distribution Shift]] (related to) — Learned policy visits states unlike the data
- [[Reinforcement Learning]] (part of) — Evaluation challenge specific to RL
