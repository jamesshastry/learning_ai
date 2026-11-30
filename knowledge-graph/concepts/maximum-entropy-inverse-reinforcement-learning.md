---
aliases: ["Max-Ent IRL", "MaxEnt IRL"]
tags: [imitation-learning, reward-learning]
type: concept
first_seen: cs234/08
sources:
  - course: cs234
    lecture: "08"
    timestamps: ["12:51", "43:18", "49:30"]
---
# Maximum Entropy Inverse Reinforcement Learning

Ziebart et al. (2008) pick the trajectory distribution with maximum entropy subject to matching expert feature or reward expectations. The reward is fit by maximizing the likelihood of the demonstrations under that distribution, alternating between computing an optimal policy, state visitation frequencies, and a gradient step. The original version assumes linear rewards and known dynamics. Finn et al. (2016) relaxed both.

## Key Points from Sources

- **cs234 Lecture 08**

## Related Concepts

- [[Maximum Entropy Trajectory Distribution]] (uses) — likelihood model
- [[State Visitation Frequencies]] (uses) — gradient term
- [[Value Iteration]] (uses) — inner loop for optimal policy
