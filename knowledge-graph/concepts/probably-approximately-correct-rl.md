---
aliases: ["PAC RL", "PAC algorithm", "PAC"]
tags: [theory, exploration]
type: concept
first_seen: cs234/12
sources:
  - course: cs234
    lecture: "12"
    timestamps: ["30:34", "31:58", "34:19"]
  - course: cs234
    lecture: "13"
    timestamps: ["17:25", "19:19"]
  - course: cs234
    lecture: "16"
    timestamps: ["12:14", "13:30", "15:34"]
---
# Probably Approximately Correct RL

An algorithm is PAC if, with high probability, it chooses an epsilon-near-optimal action on all but a number of steps that is polynomial in the size of the state and action spaces, 1/epsilon, 1/delta and 1/(1-gamma). Random acting fails this because it makes mistakes forever. The bounds can be extremely loose, for example about 10^12 steps for a 10-state MDP.

## Key Points from Sources

- **cs234 Lecture 12**
- **cs234 Lecture 13**
- **cs234 Lecture 16**

## Related Concepts

- [[Cumulative Regret]] (contrasts with) — A different optimality notion
- [[Optimism Under Uncertainty]] (uses) — Typical basis of PAC algorithms
- [[Model-Based Interval Estimation with Exploration Bonus]] (related to) — An example PAC algorithm
