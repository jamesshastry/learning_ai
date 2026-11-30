---
aliases: ["RL^2", "Fast Reinforcement Learning via Slow Reinforcement Learning", "Learning to Reinforcement Learn"]
tags: [meta-learning, reinforcement-learning]
type: concept
first_seen: cs224r/13
sources:
  - course: cs224r
    lecture: "13"
    timestamps: ["31:48", "51:34"]
---
# RL2

An early black-box meta-RL approach (Duan et al. 2017, with Wang et al. 2017 a concurrent variant) using a recurrent network whose hidden state persists across episodes within a task. It was trained with an on-policy TRPO/A3C-style base algorithm, so meta-training was data hungry compared with off-policy methods.

## Key Points from Sources

- **cs224r Lecture 13**

## Related Concepts

- [[Black-Box Meta-RL]] (example of) — Canonical RNN instance
- [[TRPO]] (uses) — On-policy base optimizer
