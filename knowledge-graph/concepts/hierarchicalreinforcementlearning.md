---
aliases: ["HRL", "hierarchical RL"]
tags: [hierarchical-rl, reinforcement-learning]
type: concept
first_seen: cs4756/26
sources:
  - course: cs4756
    lecture: "26"
    timestamps: []
---
# hierarchical_reinforcement_learning

A class of RL algorithms that jointly learn both a high-level policy π_H(z_k|s_{t_k}) and a low-level policy π_L(a_t|s,z_k) from environment reward. The joint objective is J(π_H,π_L) = E[Σ_t γ^t r(s_t,a_t)]. The main challenge is credit assignment: as π_L changes, old high-level transitions become off-policy.


## Key Points from Sources

- **cs4756 Lecture 26**

## Related Concepts

- [[hierarchical_decision_making]] (related to)
- [[options_framework]] (related to)
- [[hiro]] (related to)
