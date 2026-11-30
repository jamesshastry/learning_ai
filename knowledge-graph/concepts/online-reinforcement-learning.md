---
aliases: ["online RL"]
tags: [reinforcement-learning]
type: concept
first_seen: cs224r/03
sources:
  - course: cs224r
    lecture: "03"
    timestamps: ["01:44", "03:22", "04:30"]
---
# Online Reinforcement Learning

RL that repeatedly collects new data with the current policy and uses it to improve the policy: initialize, run the policy for a batch, improve, repeat. It contrasts with offline learning from a fixed dataset.

## Key Points from Sources

- **cs224r Lecture 03**

## Related Concepts

- [[Imitation Learning]] (contrasts with) — Imitation learning is offline and cannot improve with practice
- [[Policy Gradients]] (prerequisite for) — Policy gradient is the first online algorithm
