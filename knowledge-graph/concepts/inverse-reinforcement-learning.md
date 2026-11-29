---
aliases: ["IRL", "reward inference"]
tags: [irl, reward-learning, imitation-learning]
type: concept
first_seen: cs4756/13
sources:
  - course: cs4756
    lecture: "13"
    timestamps: []
---
# Inverse Reinforcement Learning

Given expert trajectories {tau_i} sampled from pi*, infer a reward function r_psi(s,a) such that pi* is optimal under that reward. In contrast to forward RL (given reward, find policy), IRL recovers the reward from behavior. Challenges include the trivial R=0 solution, needing pi* to be truly optimal, and computational intractability of enumerating all policies.

## Key Points from Sources

- **cs4756 Lecture 13**

## Related Concepts

- [[Max Margin IRL]] (related to) — Max margin IRL is one algorithmic approach to IRL
- [[Feature Expectation Matching]] (prerequisite for) — Linear IRL reduces to matching feature expectations
- [[Supervised Reward Learning]] (contrasts with) — Supervised learning needs explicit reward labels; IRL only needs demonstrations
- [[Linear Reward Function IRL]] (part of) — Linear parameterization makes IRL tractable
