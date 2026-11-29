---
aliases: ["MBPO", "branched rollouts", "model-based policy optimization"]
tags: [model-based-rl, rollout, sample-efficiency]
type: concept
first_seen: cs4756/12
sources:
  - course: cs4756
    lecture: "12"
    timestamps: []
---
# Short Rollout Model-Based RL

A model-based RL strategy that generates short synthetic rollouts branched from real states sampled from a replay buffer, rather than rolling out full trajectories from the start. Reduces compounding error while maintaining coverage of states encountered by the policy. Used in MBPO (Janner et al. 2019).

## Key Points from Sources

- **cs4756 Lecture 12**

## Related Concepts

- [[Compounding Error]] (related to) — Short rollouts limit compounding error growth
- [[Dyna]] (related to) — MBPO generalizes the Dyna idea with short branched rollouts
