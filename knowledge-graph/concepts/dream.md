---
aliases: ["Decoupled Reward-free ExplorAtion and Execution in Meta-RL"]
tags: [meta-rl, exploration, algorithm]
type: concept
first_seen: cs224r/14
sources:
  - course: cs224r
    lecture: "14"
    timestamps: ["01:04:26", "01:05:11", "01:06:03", "01:07:44"]
---
# DREAM

A meta-RL algorithm from Liu, Raghunathan, Liang and Finn (ICML 2021) that trains an execution policy on a bottlenecked task representation and a separate exploration policy rewarded by information gain about that representation. It is consistent with end-to-end optimization, needs far fewer samples in a bandit-like example (O(|A| log |A|) versus Omega(|A|^2 log |A|) for RL2), and requires a task identifier.

## Key Points from Sources

- **cs224r Lecture 14**

## Related Concepts

- [[Exploration-Execution Coupling Problem]] (contrasts with) — Designed to avoid the coupling
- [[Meta-Reinforcement Learning]] (example of) — A method for meta-exploration
