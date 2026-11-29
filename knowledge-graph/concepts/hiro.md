---
aliases: ["HIRO", "Hindsight Experience Replay for Hierarchical RL", "off-policy HRL"]
tags: [hierarchical-rl, off-policy, goal-relabeling]
type: concept
first_seen: cs4756/26
sources:
  - course: cs4756
    lecture: "26"
    timestamps: []
---
# hiro

Nachum et al. Hierarchical RL with off-policy correction. Addresses the non-stationarity problem: as the low-level policy π_L changes, old (s_t, g, s_{t+1}) transitions stored in the replay buffer become invalid for π_H. HIRO relabels the stored high-level goal g with g̃ — the goal that maximizes the likelihood of the observed low-level trajectory under the *current* π_L — enabling stable off-policy training of π_H.


## Key Points from Sources

- **cs4756 Lecture 26**

## Related Concepts

- [[hierarchical_reinforcement_learning]] (related to)
- [[hierarchical_decision_making]] (related to)
