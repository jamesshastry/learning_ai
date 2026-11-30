---
aliases: ["inverse RL", "Inverse RL", "IRL", "reward inference"]
tags: [imitation-learning, reward-learning, imitation, irl]
type: concept
first_seen: cs234/07
sources:
  - course: cs234
    lecture: "07"
    timestamps: ["01:03:48", "01:04:48"]
  - course: cs234
    lecture: "08"
    timestamps: ["08:28", "11:59"]
  - course: cs234
    lecture: "15"
    timestamps: ["34:21", "34:28"]
  - course: cs4756
    lecture: "13"
    timestamps: []
---
# Inverse Reinforcement Learning

Given expert trajectories {tau_i} sampled from pi*, infer a reward function r_psi(s,a) such that pi* is optimal under that reward. In contrast to forward RL (given reward, find policy), IRL recovers the reward from behavior. Challenges include the trivial R=0 solution, needing pi* to be truly optimal, and computational intractability of enumerating all policies.

## Key Points from Sources

- **cs234 Lecture 07**
- **cs234 Lecture 08**
- **cs234 Lecture 15**
- **cs4756 Lecture 13**

## Related Concepts

- [[Reward Ambiguity]] (related to) — Its central difficulty
- [[Feature Expectation Matching]] (uses) — Linear-feature formulation
- [[Maximum Entropy Inverse Reinforcement Learning]] (prerequisite for) — one resolution of ambiguity
- [[Revealed Preferences]] (enables) — Infers preferences from behavior
- [[Max Margin IRL]] (related to) — Max margin IRL is one algorithmic approach to IRL
- [[Feature Expectation Matching]] (prerequisite for) — Linear IRL reduces to matching feature expectations
- [[Reward Model]] (contrasts with) — Supervised learning needs explicit reward labels; IRL only needs demonstrations
- [[Linear Reward Function IRL]] (part of) — Linear parameterization makes IRL tractable
