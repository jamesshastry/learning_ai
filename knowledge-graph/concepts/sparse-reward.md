---
aliases: ["sparse reward signal", "binary reward", "goal-conditioned reward"]
tags: [reward, sparse, reinforcement-learning, rl]
type: concept
first_seen: cs4756/03
sources:
  - course: cs4756
    lecture: "03"
    timestamps: []
  - course: cs4756
    lecture: "13"
    timestamps: []
---
# Sparse Reward

A reward function that returns a nonzero signal only when the goal is reached: R(s,a,s') = 1[s' = g] or 1[d(s',g) < epsilon] or 1[s' in S_success]. Provides no intermediate feedback; all pre-goal trajectories look equally bad. Can add -1 offset to penalize each non-goal step, making V(s) approximate negative discounted distance.

## Key Points from Sources

- **cs4756 Lecture 03**
- **cs4756 Lecture 13**

## Related Concepts

- [[Reward Function]] (part of) — Sparse reward is a special form of the reward function R.
- [[Reward Shaping]] (contrasts with) — Dense/shaped rewards provide signal at every step to alleviate sparsity.
- [[Dense Reward]] (contrasts with) — Dense reward provides per-step feedback; sparse does not
- [[Reward Shaping]] (prerequisite for) — Sparse rewards motivate reward shaping to provide intermediate guidance
- [[Potential-Based Reward Shaping]] (related to) — Potential-based shaping can densify a sparse reward safely
